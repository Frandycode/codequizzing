/**
 * StackIcons.jsx — One source of truth for all stack icons.
 */
import { FaLaptopCode }    from "react-icons/fa";
import { FaGitAlt }        from "react-icons/fa";
import { FcLinux }         from "react-icons/fc";
import { IoLogoPython, IoLogoJavascript } from "react-icons/io5";
import { TbBinaryTree }    from "react-icons/tb";

export const STACK_ORDER = ["Linux", "Git", "Python", "JavaScript", "DSA"];

export const STACK_META = {
  Linux:      { color: "#f97316" },
  Git:        { color: "#f05033" },
  Python:     { color: "#3b82f6" },
  JavaScript: { color: "#f0db4f" },
  DSA:        { color: "#38bdf8" },
};

function DSAIcon({ size = 18 }) {
  return <TbBinaryTree size={size} color="#38bdf8" />;
}

export function StackIcon({ stack, size = 18 }) {
  const col = STACK_META[stack]?.color || "currentColor";
  switch (stack) {
    case "Linux":      return <FcLinux size={size} />;
    case "Git":        return <FaGitAlt size={size} color={col} />;
    case "Python":     return <IoLogoPython size={size} color={col} />;
    case "JavaScript": return <IoLogoJavascript size={size} color={col} />;
    case "DSA":        return <DSAIcon size={size} />;
    default:           return null;
  }
}

export function AppLogoIcon({ size = 15, color = "#c9a84c" }) {
  return <FaLaptopCode size={size} color={color} />;
}
