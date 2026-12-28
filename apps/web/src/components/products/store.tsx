"use client";
import { useEffect, useState, type CSSProperties } from "react";
import { track } from "@/lib/analytics";
import Image from "next/image";
import { catalog, showrooms, type Shop, type Item } from "@/lib/showrooms";
import styles from "./store.module.css";

// Project the next working days onto a calendar of local dates. No time zone
// conversion of appointment times, which are always displayed in New York time.
function dates(host: string) {
  const today = new Date().toLocaleDateString("sv-SE", {
    timeZone: "America/New_York",
  });
  const date = new Date(today + "T12:00:00Z");
  const result = [];
  while (result.length < 4) {
    date.setUTCDate(date.getUTCDate() + 1);
    const weekday = date.getUTCDay();
    const days =
      host === "Maya"
        ? [1, 3, 5]
        : host === "River"
          ? [2, 4, 6]
          : [1, 2, 3, 4, 5];
    if (days.includes(weekday))
      result.push({
        label: date.toLocaleDateString("en-US", {
          timeZone: "UTC",
          weekday: "short",
          month: "short",
          day: "numeric",
        }),
        weekday,
      });
  }
  return result;
}
function slots(item: Item, weekday: number) {
  const shifts =
    item.host === "Jordan"
      ? [[9, 17]]
      : item.host === "Maya"
        ? [[7, 12]]
        : [[9, 13]];
  if (item.host !== "Jordan" && weekday < 5) shifts.push([17, 20]);
  const span = (item.minutes ?? 60) + (item.buffer ?? 0);
  const times = [];
  for (const [a, b] of shifts) {
    for (let t = a * 60; t + span <= b * 60; t += span) {
      times.push(
        (Math.floor(t / 60) % 12 || 12) +
          ":" +
          String(t % 60).padStart(2, "0") +
          (t >= 720 ? " pm" : " am"),
      );
    }
  }
  return times;
}
function Calendar({ item }: { item: Item }) {
  const [days, setDays] = useState<ReturnType<typeof dates>>([]);
  useEffect(() => setDays(dates(item.host!)), [item]);
  const [day, pickDay] = useState(0);
  const [time, pickTime] = useState("");
  const [booking, book] = useState("");
  const [editing, edit] = useState(false);
  const [note, setNote] = useState("");
  const group = (item.capacity ?? 1) > 1;
  const chosen = days[day]?.label + " at " + time;
  return (
    <div>
      <p className="font-semibold">
        {item.minutes} minutes with {item.host} ·{" "}
        {group ? item.capacity + " places" : "One to one"}
      </p>
      {item.buffer ? <p>{item.buffer} minutes between appointments</p> : null}
      <p role="status" className="font-semibold my-2">
        {note} {booking && <span className="block">{booking} ET</span>}
      </p>
      {booking && !editing ? (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => {
              edit(true);
              pickTime("");
            }}
          >
            Reschedule
          </button>
          <button
            onClick={() => {
              book("");
              setNote("Sample canceled.");
              pickTime("");
            }}
          >
            Cancel booking
          </button>
        </div>
      ) : (
        <>
          <fieldset>
            <legend>Pick a day · Eastern time</legend>
            {days.map(({ label }, i) => (
              <button
                key={label}
                aria-pressed={day === i}
                onClick={() => {
                  pickDay(i);
                  pickTime("");
                }}
              >
                {label}
              </button>
            ))}
          </fieldset>
          <fieldset>
            <legend>{group ? "Choose a class" : "Choose a start time"}</legend>
            {days[day] &&
              slots(item, days[day].weekday).map((t, i) => {
                const full = i === 1 + (day % 2);
                const current = days[day].label + " at " + t === booking;
                return (
                  <button
                    key={t}
                    aria-pressed={time === t}
                    disabled={full || current}
                    onClick={() => pickTime(t)}
                  >
                    {t}
                    {(full || current || group) && (
                      <small className="block">
                        {current
                          ? "Current"
                          : full
                            ? "Full"
                            : ((i + day) % 5) + 1 + " left"}
                      </small>
                    )}
                  </button>
                );
              })}
          </fieldset>
          <button
            className={styles.solid}
            disabled={!time}
            onClick={() => {
              book(chosen);
              track(editing ? "demo-rescheduled" : "demo-booked");
              edit(false);
              setNote(editing ? "Booking moved." : "Sample booked.");
            }}
          >
            {editing ? "Move booking" : "Book a sample"}
            {time ? " · " + time : ""}
          </button>
          {editing && (
            <button onClick={() => edit(false)}>Keep original</button>
          )}
        </>
      )}
    </div>
  );
}
type Line = { name: string; price: number };
export function Store({ shop }: { shop: Shop }) {
  const { accent, paper, name, face, lead } = showrooms[shop];
  const items = catalog[shop];
  const [item, select] = useState(items[0]);
  const [bag, update] = useState<Line[]>([]);
  const [receipt, finish] = useState("");
  const [size, resize] = useState("M");
  const apparel = /tee$|hoodie$/.test(item.slug);
  const total = bag.reduce((n, l) => n + l.price, 0);
  return (
    <section
      className={styles.shop}
      style={
        { "--ink": accent, "--paper": paper, "--face": face } as CSSProperties
      }
      aria-label={name + " interactive preview"}
    >
      <div className={styles.top}>
        <strong>{name}</strong>
        <span>Demo only · No charges or reservations</span>
      </div>
      <div className="grid md:grid-cols-2 gap-5 md:gap-9">
        <div>
          <h1>{lead}</h1>
          <Image
            className="rounded-xl object-cover w-full aspect-[2/1] md:aspect-square"
            src={"/images/samples/" + item.slug + ".webp"}
            alt={item.name}
            width={840}
            height={840}
            sizes="(min-width:768px) 480px, 95vw"
            priority
          />
        </div>
        <div>
          <fieldset>
            <legend>{item.host ? "Services" : "Collection"}</legend>
            {items.map((p) => (
              <button
                key={p.slug}
                aria-pressed={item === p}
                onClick={() => {
                  select(p);
                  finish("");
                  resize("M");
                }}
              >
                {p.name.replace(/ \(.+\)$/, "").replace("Free ", "")}
              </button>
            ))}
          </fieldset>
          <h2>
            {item.name} · {item.price ? "$" + item.price : "Free"}
          </h2>
          <p className="mb-3">{item.description}</p>
          <div hidden={!item.host}>
            {items
              .filter((p) => p.host)
              .map((p) => (
                <div key={p.slug} hidden={p !== item}>
                  <Calendar item={p} />
                </div>
              ))}
          </div>
          {!item.host && (
            <>
              {apparel && (
                <fieldset>
                  <legend>Size</legend>
                  {["S", "M", "L", "XL"].map((s) => (
                    <button
                      aria-pressed={s === size}
                      key={s}
                      onClick={() => resize(s)}
                    >
                      {s}
                    </button>
                  ))}
                </fieldset>
              )}
              <button
                className={styles.solid}
                onClick={() => {
                  finish("");
                  update([
                    ...bag,
                    {
                      name: item.name + (apparel ? " · " + size : ""),
                      price: item.price,
                    },
                  ]);
                }}
              >
                Add to bag · ${item.price}
              </button>
              <div role="status">
                {receipt || (
                  <h3 className="mt-4 font-bold">
                    Bag ({bag.length}) · ${total}
                  </h3>
                )}
              </div>
              {bag.map((l, i) => (
                <div
                  className="flex items-center justify-between border-b gap-2"
                  key={i}
                >
                  <span>
                    {l.name} · ${l.price}
                  </span>
                  <button
                    aria-label={"Remove " + l.name}
                    onClick={() => update(bag.filter((_, j) => i !== j))}
                  >
                    Remove
                  </button>
                </div>
              ))}
              {bag.length > 0 && (
                <button
                  onClick={() => {
                    track("demo-checkout", { shop });
                    finish(
                      "Sample order complete · $" +
                        total +
                        ". No payment taken.",
                    );
                    update([]);
                  }}
                >
                  Simulate {shop === "crypto" ? "digital " : ""}checkout · $
                  {total}
                </button>
              )}
            </>
          )}
        </div>
      </div>
      <p className="pt-5 text-sm">Sample data. Refresh to start over.</p>
    </section>
  );
}
