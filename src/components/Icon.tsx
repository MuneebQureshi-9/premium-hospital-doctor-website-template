import { Stethoscope, HeartPulse, Baby, Users, Bone, FlaskConical } from "lucide-react";
import type { IconKey } from "../data";

const map = { stethoscope: Stethoscope, heart: HeartPulse, baby: Baby, users: Users, bone: Bone, flask: FlaskConical };
export default function DeptIcon({ name, className }: { name: IconKey; className?: string }) {
  const C = map[name];
  return <C className={className} aria-hidden="true" />;
}
