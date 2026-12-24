import Image from "next/image";
import Link from "next/link";
import { showrooms, shopNames, catalog } from "@/lib/showrooms";
export function DemosGallery() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
      {shopNames.map((key, i) => {
        const demo = showrooms[key];
        return (
          <Link
            href={"/demos/" + key}
            key={key}
            className={
              "group rounded-2xl overflow-hidden " +
              (i < 2 ? "sm:col-span-3" : "sm:col-span-2")
            }
            style={{ background: demo.paper, color: demo.accent }}
          >
            <Image
              width={640}
              height={350}
              sizes="(max-width:640px) 90vw, 450px"
              src={"/images/samples/" + catalog[key][0].slug + ".webp"}
              alt=""
              className="w-full object-cover aspect-[2/1]"
            />
            <div className="p-5">
              <p>{demo.label}</p>
              <h3
                className="text-3xl font-bold mb-4"
                style={{ fontFamily: demo.face }}
              >
                {demo.name}
              </h3>
              <span className="font-semibold underline underline-offset-4">
                {demo.action} →
              </span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
