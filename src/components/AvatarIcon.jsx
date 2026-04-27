/**
 * AvatarIcon.jsx
 * Single source of truth for all user avatars.
 *
 * Usage:
 *   <AvatarIcon avatarId="graduate" size={28} />
 *   <AvatarIcon avatarId={null} size={20} />  ← renders default (sunglasses)
 */
import { CgGirl }                    from "react-icons/cg";
import { FaUserGraduate, FaUser,
         FaUserTie, FaUserSecret,
         FaAccessibleIcon, FaEarlybirds, FaGithubAlt } from "react-icons/fa";
import { BsFillEmojiSunglassesFill } from "react-icons/bs";
import { DiAndroid, DiProlog }       from "react-icons/di";
import { SiCodeproject }             from "react-icons/si";

export const AVATARS = [
  {
    id:    "sunglasses",
    Icon:  BsFillEmojiSunglassesFill,
    label: "Cool",
    color: "#ea580c",
  },
  {
    id:    "girl",
    Icon:  CgGirl,
    label: "Girl",
    color: "#db2777",
  },
  {
    id:    "graduate",
    Icon:  FaUserGraduate,
    label: "Graduate",
    color:      "#f8fafc",                    // light on dark bg
    colorLight: "#020617",                    // dark on light bg
  },
  {
    id:    "user",
    Icon:  FaUser,
    label: "User",
    color: "#6ee7b7",
  },
  {
    id:    "tie",
    Icon:  FaUserTie,
    label: "Pro",
    color: "#fde047",
  },
  {
    id:    "secret",
    Icon:  FaUserSecret,
    label: "007",
    color:      "#64748b",                    // dark mode
    colorLight: "#94a3b8",                    // light mode
  },
  {
    id:    "android",
    Icon:  DiAndroid,
    label: "Android",
    color: "#16a34a",
  },
  {
    id:    "prolog",
    Icon:  DiProlog,
    label: "Prolog",
    color: "#fb7185",
  },
  {
    id:    "accessible",
    Icon:  FaAccessibleIcon,
    label: "Ally",
    color: "#38bdf8",
  },
  {
    id:    "earlybird",
    Icon:  FaEarlybirds,
    label: "Earlybird",
    color: "#f59e0b",
  },
  {
    id:    "githubalt",
    Icon:  FaGithubAlt,
    label: "GitHub",
    color: "#7c3aed",
  },
  {
    id:    "codeproject",
    Icon:  SiCodeproject,
    label: "Coder",
    color:      "#DBCEA5",                    // warm cream — dark mode
    colorLight: "#8A7650",                    // muted tan — light mode
  },
];

export const DEFAULT_AVATAR = "sunglasses";

export function getAvatar(id, isDark = true) {
  const av = AVATARS.find(a => a.id === id) || AVATARS[0];
  // If avatar has a light-mode override and we're in light mode, use it
  const color = (!isDark && av.colorLight) ? av.colorLight : av.color;
  return { ...av, color };
}

export default function AvatarIcon({ avatarId, size = 20, style = {}, isDark = true }) {
  const av   = getAvatar(avatarId || DEFAULT_AVATAR, isDark);
  const Icon = av.Icon;
  return <Icon size={size} color={av.color} style={style} />;
}
