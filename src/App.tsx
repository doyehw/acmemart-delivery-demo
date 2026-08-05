import { ProductCard } from "./components/ProductCard";
import { calculateDeliveryDate } from "./delivery/calculateDeliveryDate";
import { SYNTHETIC_HOLIDAYS } from "./delivery/holidays";

const DEFAULT_DEMO_TIME = "2026-08-10T23:01:00+09:00";
const CUTOFF_HOUR = 23;

function getSyntheticOrderTime(): Date {
  const query = new URLSearchParams(window.location.search);
  const input = query.get("orderTime") ?? DEFAULT_DEMO_TIME;
  const parsed = new Date(input);

  return Number.isNaN(parsed.getTime()) ? new Date(DEFAULT_DEMO_TIME) : parsed;
}

function App() {
  const orderTime = getSyntheticOrderTime();
  const promisedDate = calculateDeliveryDate({
    orderTime,
    cutoffHour: CUTOFF_HOUR,
    holidays: SYNTHETIC_HOLIDAYS,
  });

  return (
    <div className="app">
      <header className="site-header">
        <a className="brand" href="/" aria-label="AcmeMart home">
          <span className="brand-mark">A</span>
          <span>AcmeMart</span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#shop">Shop</a>
          <a href="#deals">Deals</a>
          <a href="#orders">Orders</a>
        </nav>
        <div className="header-actions" aria-label="Account actions">
          <button type="button" aria-label="Search">
            ⌕
          </button>
          <button type="button" aria-label="Shopping bag">
            Bag <span>0</span>
          </button>
        </div>
      </header>

      <div className="breadcrumb">
        <span>Audio</span>
        <span aria-hidden="true">/</span>
        <span>Headphones</span>
        <span aria-hidden="true">/</span>
        <strong>Midnight Pro</strong>
      </div>

      <ProductCard
        promisedDate={promisedDate}
        orderTime={orderTime}
        cutoffHour={CUTOFF_HOUR}
      />

      <footer>
        <span>Secure checkout</span>
        <span>Fast, predictable delivery</span>
        <span>Human support, 7 days a week</span>
      </footer>
    </div>
  );
}

export default App;
