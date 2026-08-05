interface ProductCardProps {
  promisedDate: string;
  orderTime: Date;
  cutoffHour: number;
}

function formatOrderTime(date: Date): string {
  const formatted = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    weekday: "long",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(date);

  return `${formatted} KST`;
}

function formatPromisedDate(dateKey: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(new Date(`${dateKey}T12:00:00+09:00`));
}

function getDeliveryHeadline(orderTime: Date, promisedDate: string): string {
  const orderDateParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Seoul",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(orderTime);
  const values = Object.fromEntries(
    orderDateParts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, Number(part.value)]),
  );
  const tomorrow = new Date(
    Date.UTC(values.year, values.month - 1, values.day + 1),
  );
  const tomorrowKey = [
    tomorrow.getUTCFullYear(),
    String(tomorrow.getUTCMonth() + 1).padStart(2, "0"),
    String(tomorrow.getUTCDate()).padStart(2, "0"),
  ].join("-");

  if (promisedDate === tomorrowKey) {
    return "Arrives tomorrow";
  }

  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Seoul",
    weekday: "long",
  }).format(new Date(`${promisedDate}T12:00:00+09:00`));

  return `Arrives ${weekday}`;
}

function HeadphonesIllustration() {
  return (
    <svg
      aria-label="Midnight wireless headphones"
      className="product-illustration"
      viewBox="0 0 520 420"
      role="img"
    >
      <defs>
        <linearGradient id="earcup" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#252a36" />
          <stop offset="100%" stopColor="#090b10" />
        </linearGradient>
        <linearGradient id="band" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#3c4456" />
          <stop offset="50%" stopColor="#171b24" />
          <stop offset="100%" stopColor="#3c4456" />
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow
            dx="0"
            dy="24"
            floodColor="#0a1020"
            floodOpacity=".26"
            stdDeviation="22"
          />
        </filter>
      </defs>
      <ellipse cx="260" cy="350" rx="170" ry="30" fill="#dbe1e8" opacity=".8" />
      <g filter="url(#shadow)">
        <path
          d="M132 228v-42c0-104 57-158 128-158s128 54 128 158v42"
          fill="none"
          stroke="url(#band)"
          strokeLinecap="round"
          strokeWidth="38"
        />
        <path
          d="M149 204v-27c0-82 45-126 111-126s111 44 111 126v27"
          fill="none"
          stroke="#596274"
          strokeLinecap="round"
          strokeWidth="7"
        />
        <rect
          width="92"
          height="158"
          x="90"
          y="194"
          fill="url(#earcup)"
          rx="42"
          transform="rotate(-6 136 273)"
        />
        <rect
          width="92"
          height="158"
          x="338"
          y="194"
          fill="url(#earcup)"
          rx="42"
          transform="rotate(6 384 273)"
        />
        <rect
          width="33"
          height="105"
          x="164"
          y="220"
          fill="#313846"
          rx="16"
          transform="rotate(-6 180 272)"
        />
        <rect
          width="33"
          height="105"
          x="323"
          y="220"
          fill="#313846"
          rx="16"
          transform="rotate(6 339 272)"
        />
        <circle cx="136" cy="272" r="17" fill="#ff5a1f" />
        <circle cx="384" cy="272" r="17" fill="#ff5a1f" />
        <path
          d="M128 272h16M376 272h16"
          stroke="#ffb093"
          strokeLinecap="round"
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}

export function ProductCard({
  promisedDate,
  orderTime,
  cutoffHour,
}: ProductCardProps) {
  return (
    <main className="product-shell">
      <section className="product-visual" aria-label="Product image">
        <span className="product-tag">ACMEMART EXCLUSIVE</span>
        <HeadphonesIllustration />
        <div className="visual-caption">
          <span>30-day returns</span>
          <span aria-hidden="true">•</span>
          <span>2-year warranty</span>
        </div>
      </section>

      <section className="product-details">
        <div>
          <p className="eyebrow">ACMEMART AUDIO</p>
          <h1>Midnight Pro Headphones</h1>
          <div className="rating-row">
            <span className="stars" aria-label="4.8 out of 5 stars">
              ★★★★★
            </span>
            <span>4.8</span>
            <span className="divider">·</span>
            <span>2,481 reviews</span>
          </div>
        </div>

        <div className="price-row">
          <span className="price">$89.00</span>
          <span className="shipping-copy">Free shipping</span>
        </div>

        <div className="option-block">
          <span className="option-label">Color</span>
          <div className="color-choice">
            <span className="color-swatch" />
            Midnight Black
          </div>
        </div>

        <section className="delivery-card" aria-label="Delivery promise">
          <div className="truck-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24">
              <path d="M3 5h11v10H3zM14 9h4l3 3v3h-7z" />
              <circle cx="7" cy="17" r="2" />
              <circle cx="18" cy="17" r="2" />
            </svg>
          </div>
          <div className="delivery-content">
            <span className="delivery-kicker">NEXT-DAY DELIVERY</span>
            <strong>{getDeliveryHeadline(orderTime, promisedDate)}</strong>
            <span className="delivery-date">
              {formatPromisedDate(promisedDate)}
            </span>
          </div>
          <span className="stock-pill">In stock</span>
        </section>

        <dl className="demo-facts">
          <div>
            <dt>Synthetic order time</dt>
            <dd>{formatOrderTime(orderTime)}</dd>
          </div>
          <div>
            <dt>Fulfillment cutoff</dt>
            <dd>{cutoffHour}:00 KST</dd>
          </div>
        </dl>

        <button className="add-button" type="button">
          Add to cart
        </button>

        <p className="demo-disclosure">
          Fictional customer and synthetic data for demonstration purposes.
        </p>
      </section>
    </main>
  );
}
