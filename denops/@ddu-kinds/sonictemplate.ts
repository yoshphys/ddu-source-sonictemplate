import { ActionFlags } from "@shougo/ddu-vim/types";
import type {
  ActionArguments,
  DduItem,
  Previewer,
} from "@shougo/ddu-vim/types";
import { BaseKind } from "@shougo/ddu-vim/kind";

export type ActionData = {
  name: string;
  path?: string;
};

type Params = Record<never, never>;

export class Kind extends BaseKind<Params> {
  override actions: Record<
    string,
    (args: ActionArguments<Params>) => Promise<ActionFlags>
  > = {
    apply: async (args: ActionArguments<Params>) => {
      const action = args.items[0]?.action as ActionData | undefined;
      if (!action) {
        return ActionFlags.None;
      }

      const mode = await args.denops.call("mode") as string;
      await args.denops.call("sonictemplate#apply", action.name, mode);

      return ActionFlags.None;
    },
  };

  override getPreviewer(args: {
    item: DduItem;
  }): Promise<Previewer | undefined> {
    const action = args.item.action as ActionData | undefined;
    if (!action?.path) {
      return Promise.resolve(undefined);
    }

    return Promise.resolve({
      kind: "buffer",
      path: action.path,
    });
  }

  override params(): Params {
    return {};
  }
}
