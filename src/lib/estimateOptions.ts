import { services } from "@/data/services";

/** The estimate form's service checkboxes. src/lib/coverage.ts asserts they cover every service. */
export const estimateServiceOptions = services.map((service) => service.title);
