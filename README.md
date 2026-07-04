# ddu-source-sonictemplate

[vim-sonictemplate](https://github.com/mattn/vim-sonictemplate) source for
[ddu.vim](https://github.com/Shougo/ddu.vim).

See [help](doc/ddu-source-sonictemplate.txt)

## Required

- [ddu.vim](https://github.com/Shougo/ddu.vim)
- [denops.vim](https://github.com/vim-denops/denops.vim)
- [vim-sonictemplate](https://github.com/mattn/vim-sonictemplate)

## Configuration

```vim
call ddu#custom#patch_global({
    \   'kindOptions': {
    \     'sonictemplate': {
    \       'defaultAction': 'apply',
    \     },
    \   }
    \ })
```

## Usage

```vim
call ddu#start({'sources': [{'name': 'sonictemplate'}]})
```

Selecting an item expands the corresponding template into the current
buffer through `sonictemplate#apply()`, so `{{_input_:var}}`,
`{{_expr_:xxx}}`, `{{_cursor_}}` and the other template variables behave the
same as `:Template` does.
