import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import { base44 } from "@/api/base44Client";

export default function EnableNotificationsButton() {
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    setLoading(true);
    try {
      const res = await base44.functions.invoke("createKodePushSubscribeSession", {});
      const url = res?.data?.subscribe_url;
      if (url) {
        window.open(url, "_blank", "noopener,noreferrer");
      } else {
        console.error("No subscribe_url in response:", res);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button onClick={handleClick} disabled={loading}>
      <Bell className="w-4 h-4 mr-1.5" />
      {loading ? "Opening…" : "Enable notifications"}
    </Button>
  );
}