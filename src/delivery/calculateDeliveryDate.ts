export interface DeliveryDateInput {
  orderTime: Date;
  cutoffHour: number;
  holidays: readonly string[];
}

const KST_TIME_ZONE = "Asia/Seoul";

interface KstParts {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
}

function getKstParts(date: Date): KstParts {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: KST_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const values = Object.fromEntries(
    formatter
      .formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, Number(part.value)]),
  );

  return {
    year: values.year,
    month: values.month,
    day: values.day,
    hour: values.hour,
    minute: values.minute,
  };
}

function toDateKey(year: number, month: number, day: number): string {
  return [
    String(year).padStart(4, "0"),
    String(month).padStart(2, "0"),
    String(day).padStart(2, "0"),
  ].join("-");
}

function nextBusinessDay(
  year: number,
  month: number,
  day: number,
  holidays: readonly string[],
): string {
  const candidate = new Date(Date.UTC(year, month - 1, day));

  do {
    candidate.setUTCDate(candidate.getUTCDate() + 1);
  } while (
    candidate.getUTCDay() === 0 ||
    candidate.getUTCDay() === 6 ||
    holidays.includes(
      toDateKey(
        candidate.getUTCFullYear(),
        candidate.getUTCMonth() + 1,
        candidate.getUTCDate(),
      ),
    )
  );

  return toDateKey(
    candidate.getUTCFullYear(),
    candidate.getUTCMonth() + 1,
    candidate.getUTCDate(),
  );
}

/**
 * Returns the promised delivery date as a YYYY-MM-DD calendar date in KST.
 *
 */
export function calculateDeliveryDate({
  orderTime,
  cutoffHour,
  holidays,
}: DeliveryDateInput): string {
  const kst = getKstParts(orderTime);
  const isAfterCutoff =
    kst.hour > cutoffHour || (kst.hour === cutoffHour && kst.minute >= 0);

  const nextDeliveryDate = nextBusinessDay(
    kst.year,
    kst.month,
    kst.day,
    holidays,
  );

  if (!isAfterCutoff) {
    return nextDeliveryDate;
  }

  const nextDeliveryDay = new Date(`${nextDeliveryDate}T00:00:00Z`);

  return nextBusinessDay(
    nextDeliveryDay.getUTCFullYear(),
    nextDeliveryDay.getUTCMonth() + 1,
    nextDeliveryDay.getUTCDate(),
    holidays,
  );
}
