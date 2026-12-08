import { http } from "@/lib/http";

export default abstract class Service {
  protected readonly http = http;
}
