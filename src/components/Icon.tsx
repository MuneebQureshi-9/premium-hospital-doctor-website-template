import { Stethoscope, HeartPulse, Baby, Users, Bone, FlaskConical, Scan, Siren } from "lucide-react";
import type { IconKey } from "../data";

const map = {
  stethoscope: Stethoscope,
  heart: HeartPulse,
  baby: Baby,
  users: Users,
  bone: Bone,
  flask: FlaskConical,
  scan: Scan,
  siren: Siren,
};

export default function DeptIcon({ name, className }: { name: IconKey; className?: string }) {
  const C = map[name] ?? Stethoscope;
  return <C className={className} aria-hidden="true" />;
}
