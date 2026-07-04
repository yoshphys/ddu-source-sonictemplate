import type { Item } from "@shougo/ddu-vim/types";
import { BaseSource } from "@shougo/ddu-vim/source";
import type { Denops } from "@denops/std";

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

        controller.enqueue(
          names.map((name) => ({
            word: name,
            action: { name },
          })),
        );
        controller.close();
      },
    });
  }

  override params(): Params {
    return {};
  }
}
