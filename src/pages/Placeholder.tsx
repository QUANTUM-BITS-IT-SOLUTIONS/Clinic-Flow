import { useLocation } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Construction } from "lucide-react";

export default function Placeholder() {
  const { pathname } = useLocation();
  const pageName = pathname.split("/").filter(Boolean).pop() || "page";

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="max-w-sm text-center">
        <CardContent className="flex flex-col items-center gap-3 p-8">
          <Construction className="h-10 w-10 text-muted-foreground" />
          <h2 className="text-lg font-semibold text-foreground capitalize">{pageName}</h2>
          <p className="text-sm text-muted-foreground">
            This module will be built in the next phase. The UI shell is ready for it.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
