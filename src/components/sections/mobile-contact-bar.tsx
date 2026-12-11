export function MobileContactBar() {
  return (
    <div className="mbar">
      <a
        className="pill cond"
        href="https://wa.me/919995404043?text=Hi%20MADPOP%2C%20I%27d%20like%20to%20enquire."
        target="_blank"
        rel="noopener noreferrer"
        data-tip="Chat on WhatsApp · +91 99954 04043"
      >
        {"WhatsApp"}
      </a>
      <a
        className="pill cond dk"
        href="https://www.google.com/maps/search/?api=1&query=Gokulam+Galleria+Mavoor+Road+Kozhikode"
        target="_blank"
        rel="noopener noreferrer"
      >
        {"Directions"}
      </a>
    </div>
  );
}
