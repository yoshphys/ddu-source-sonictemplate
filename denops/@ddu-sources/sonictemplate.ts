import type { Item } from "@shougo/ddu-vim/types";
import { BaseSource } from "@shougo/ddu-vim/source";
import type { Denops } from "@denops/std";
import * as fn from "@denops/std/function";

import type { ActionData } from "../@ddu-kinds/sonictemplate.ts";

type Params = Record<never, never>;

export class Source extends BaseSource<Params> {
  override kind = "sonictemplate";

  override gather(args: {
    denops: Denops;
  }): ReadableStream<Item<ActionData>[]> {
    return new ReadableStream({
      async start(controller) {
        const names = await args.denops.call(
          "sonictemplate#complete",
          "",
          "",
          0,
        ) as string[];

        const hasFindTemplateFile = await fn.exists(
          args.denops,
          "*sonictemplate#find_template_file",
        );

        if (!hasFindTemplateFile) {
          controller.enqueue(
            names.map((name) => ({
              word: name,
              action: { name },
            })),
          );
          controller.close();
          return;
        }

        const mode = await args.denops.call("mode") as string;
        const items = await Promise.all(names.map(async (name) => {
          const path = await args.denops.call(
            "sonictemplate#find_template_file",
            name,
            mode,
          ) as string;

          return {
            word: name,
            action: { name, path: path === "" ? undefined : path },
          };
        }));

        controller.enqueue(items);
        controller.close();
      },
    });
  }

  override params(): Params {
    return {};
  }
}
