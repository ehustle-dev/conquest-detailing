// One list drives the nav, Services table, Home lenses, footer, quote form, and Vite inputs.
// Pre-sale stays off until it is confirmed. Paint correction and ceramic coating are not in this list.
export const SERVICES = [
  {
    slug: "full-detail",
    name: "Full detail",
    on: true,
    formValue: "Full detail",
    homeName: "Full detail",
    blurb: "Inside and out in one booking, for when the whole car's due.",
    covers: "Inside and out, in one booking.",
    goodFor: "The family car after a long term, before or after a road trip, or when it's simply been a while.",
    lens: "cq-full-car",
    alt: "Clean SUV on a driveway in morning light, with a front door open showing a tidy interior.",
  },
  {
    slug: "interior-detailing",
    name: "Interior detailing",
    on: true,
    formValue: "Interior",
    homeName: "Interior",
    blurb: "For cabins that have done the school run, the footy and the beach.",
    covers: "The inside of the car, front to boot.",
    goodFor: "Crumbs, sand, spills and whatever the kids left behind.",
    lens: "cq-interior-vacuum",
    alt: "Vacuum nozzle running along the back seat of a family car, light coming through the side window.",
  },
  {
    slug: "exterior-detailing",
    name: "Exterior detailing",
    on: true,
    formValue: "Exterior",
    homeName: "Exterior",
    blurb: "The outside, cleaned by hand, not pushed through a tunnel wash.",
    covers: "The outside of the car, cleaned by hand.",
    goodFor: "A car that's tidy inside but grubby outside.",
    lens: "cq-wheel",
    alt: "Brush cleaning an alloy wheel on an SUV.",
  },
  {
    slug: "pre-sale-detailing",
    name: "Pre-sale detailing",
    on: false,
    formValue: "Pre-sale",
    homeName: "Pre-sale",
    blurb: "Selling or trading in? Tell us about the car and we'll quote a clean that gets it ready to show.",
    covers: "A clean that gets the car ready to show.",
    goodFor: "A private sale or a trade-in.",
    lens: "cq-full-car",
    alt: "Clean SUV on a driveway in morning light, with a front door open showing a tidy interior.",
  },
];

export const liveServices = () => SERVICES.filter((service) => service.on);
