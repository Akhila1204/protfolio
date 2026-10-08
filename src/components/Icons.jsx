import { Activity, Code2, Cpu, Terminal, GraduationCap, Briefcase, Award } from "lucide-react";
const map = { activity: Activity, code: Code2, cpu: Cpu, terminal: Terminal, grad: GraduationCap, briefcase: Briefcase, award: Award };
export default function Icon({ name, size = 22 }) {
  const C = map[name] || Code2;
  return <C size={size} strokeWidth={1.8} aria-hidden="true" />;
}
