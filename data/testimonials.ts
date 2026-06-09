export type Testimonial = {
  name: string;
  location: string;
  rating: number;
  quote: string;
  service: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Alana S.",
    location: "Calgary, AB",
    rating: 5,
    service: "Emergency Plumbing",
    quote:
      "FlowRight was prompt, professional, and clear about the repair before starting. The technician explained the issue and left the area cleaner than expected."
  },
  {
    name: "Jim L.",
    location: "Airdrie, AB",
    rating: 5,
    service: "Furnace Repair",
    quote:
      "Our furnace stopped during a cold week and FlowRight helped us get heat back quickly. The booking process was simple and the technician was excellent."
  },
  {
    name: "Derek D.",
    location: "Okotoks, AB",
    rating: 5,
    service: "Maintenance Plan",
    quote:
      "The maintenance plan caught a small leak before it became a major problem. I appreciated the photos and the post-visit summary."
  }
];
