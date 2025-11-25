import { Rocket } from "lucide-react";
import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <div className="flex items-center justify-center gap-2" >
        <Rocket className="h-6 w-6 text-primary" {...props} />
    </div>
  );
}
