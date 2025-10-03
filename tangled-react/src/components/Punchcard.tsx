import { clsx } from "clsx";

export interface PunchcardPoint {
  date: Date | string;
  count: number;
  future?: boolean;
}

export interface PunchcardProps {
  totalCommits: number;
  punches: PunchcardPoint[];
  className?: string;
  columns?: number;
}

const formatter = new Intl.NumberFormat();

function normalizeDate(date: Date | string): Date {
  return typeof date === "string" ? new Date(date) : date;
}

export function Punchcard({
  totalCommits,
  punches,
  className,
}: PunchcardProps) {
  return (
    <div className={clsx(className, "flex flex-col gap-4")}>
      <p className="px-2 pb-2 flex gap-2 text-sm font-bold dark:text-white">
        PUNCHCARD
        <span className="font-mono font-normal text-sm text-gray-500 dark:text-gray-400">
          {formatter.format(totalCommits)} commits
        </span>
      </p>
      <div className="grid grid-cols-28 md:grid-cols-14 gap-y-3 w-full">
        {punches.map((punch, index) => {
          const date = normalizeDate(punch.date);
          const future = punch.future ?? Number.isNaN(date.getTime())
            ? false
            : date.getTime() > Date.now();

          let size = 4;
          let color = "bg-gray-200 dark:bg-gray-700";
          let border = "";

          if (future) {
            border = "border border-gray-200 dark:border-gray-700";
          } else if (punch.count < 1) {
            size = 4;
          } else if (punch.count < 2) {
            size = 5;
            color = "bg-green-200 dark:bg-green-900";
          } else if (punch.count < 4) {
            size = 5;
            color = "bg-green-300 dark:bg-green-800";
          } else if (punch.count < 8) {
            size = 6;
            color = "bg-green-400 dark:bg-green-700";
          } else {
            size = 7;
            color = "bg-green-500 dark:bg-green-600";
          }

          const title = `${date.toISOString().slice(0, 10)}: ${punch.count} commits`;

          return (
            <div
              key={`${date.toISOString()}-${index}`}
              className="flex w-full items-center justify-center"
            >
              <span
                className={clsx(
                  "rounded-full transition-all duration-300",
                  color,
                  border,
                )}
                style={{ width: `${size}px`, height: `${size}px` }}
                title={title}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
