"use client";

import { Check } from "lucide-react";
import { useState } from "react";
import {
  BROKER_NAMES,
  type BrokerId,
  type BrokerLink,
  type LinkableBroker,
} from "../model";
import { BrokerLinkForm } from "./broker-link-form";
import { BrokerMark } from "./broker-mark";

const ORDER: BrokerId[] = ["errante", "fpg", "bitunix"];

/**
 * Choose a broker, then verify it. Radios underneath, so arrow keys move between
 * brokers like any radio group. Bitunix stays visible but can't be picked until
 * its official check is connected.
 */
export function BrokerPicker({
  links,
  returnTo,
}: {
  links: Record<BrokerId, BrokerLink>;
  returnTo: string;
}) {
  // Start on a broker that needs attention (paused or removed), else Errante.
  const [picked, setPicked] = useState<LinkableBroker>(() =>
    links.fpg.state !== "none" && links.errante.state === "none"
      ? "fpg"
      : "errante",
  );
  const link = links[picked];
  const name = BROKER_NAMES[picked];

  return (
    <div className="grid gap-6">
      <fieldset>
        <legend className="mb-3 text-sm font-medium">
          Where did you open your account?
        </legend>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {ORDER.map((broker) => {
            const disabled = broker === "bitunix";
            return (
              <label
                key={broker}
                className="group relative grid cursor-pointer content-start justify-items-start gap-3 rounded-lg border border-line-strong bg-surface p-3 transition-[border-color,box-shadow] duration-150 ease-out-expo hover:border-ink/40 has-checked:border-ink has-checked:shadow-[0_0_0_1px_var(--ink)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink has-disabled:cursor-not-allowed has-disabled:border-dashed has-disabled:bg-transparent has-disabled:hover:border-line-strong sm:p-4"
              >
                <input
                  type="radio"
                  name="broker"
                  value={broker}
                  checked={picked === broker}
                  disabled={disabled}
                  onChange={() =>
                    !disabled && setPicked(broker as LinkableBroker)
                  }
                  className="sr-only"
                />
                <BrokerMark
                  broker={broker}
                  size={40}
                  className={disabled ? "opacity-60" : undefined}
                />
                <span className="grid gap-0.5">
                  <span className="font-semibold group-has-disabled:text-muted">
                    {BROKER_NAMES[broker]}
                  </span>
                  <span className="text-xs text-muted">
                    {tileStatus(broker, links[broker])}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-2.5 right-2.5 hidden size-5 place-items-center rounded-full bg-ink text-canvas group-has-checked:grid"
                >
                  <Check className="size-3.5" strokeWidth={3} />
                </span>
              </label>
            );
          })}
        </div>
      </fieldset>

      <div className="grid gap-5 border-t border-paper-line pt-6">
        {link.state === "paused" ? (
          <p className="max-w-[52ch] text-ink">
            Your {name} link (UID ending {link.uid.slice(-4)}) is paused because
            your Discord role was removed, usually after a stretch without
            trading. Verify again once your account is active.
          </p>
        ) : link.state === "removed" ? (
          <p className="max-w-[52ch] text-ink">
            The Velour team removed your {name} link (UID ending{" "}
            {link.uid.slice(-4)}). Link another account, or contact the team on
            Discord.
          </p>
        ) : null}
        {/* Keyed so switching brokers starts a fresh form. */}
        <BrokerLinkForm key={picked} broker={picked} returnTo={returnTo} />
      </div>
    </div>
  );
}

function tileStatus(broker: BrokerId, link: BrokerLink) {
  if (broker === "bitunix") return "Opens soon";
  if (link.state === "paused") return "Paused";
  if (link.state === "removed") return "Removed";
  return "Referral list";
}
