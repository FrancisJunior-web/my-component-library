import { useAuthStore } from "../../store/useAuthStore";

interface UserAvatarProps {
  size?: number;
  radius?: number;
  fontSize?: number;
}

const getInitials = (name: string) =>
  name.trim().split(/\s+/).slice(0, 2).map(w => w[0]).join("").toUpperCase();

export const UserAvatar = ({ size = 36, radius = 11, fontSize = 13 }: UserAvatarProps) => {
  const { user } = useAuthStore();
  const initials  = user?.name ? getInitials(user.name) : "?";
  const cdtx      = user?.role === "CDTX";

  return (
    <div style={{
      width: size, height: size, borderRadius: radius, flexShrink: 0,
      background: cdtx
        ? "linear-gradient(135deg, #C0000B, #E3000F)"
        : "linear-gradient(135deg, #0F172A, #1E293B)",
      display: "flex", alignItems: "center", justifyContent: "center",
      boxShadow: cdtx
        ? "0 3px 10px rgba(227,0,15,0.35)"
        : "0 3px 10px rgba(15,23,42,0.35)",
    }}>
      <span style={{
        fontSize, fontWeight: 800, color: "#fff",
        letterSpacing: "-0.02em", lineHeight: 1, userSelect: "none",
      }}>
        {initials}
      </span>
    </div>
  );
};
