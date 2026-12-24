import type { AddJstSchoolPayload } from "../validation/add-school";

export type AddJstSchoolRequest = AddJstSchoolPayload & {
  jstProjectId: string;
};
