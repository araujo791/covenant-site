# Covenant CachyOS

[Site oficial](https://araujo791.github.io/covenant-site/) · [Builder](https://github.com/araujo791/Covenant-CachyOs-Builder) · [MachCtrl](https://github.com/araujo791/machctrl)

A página inicial compara os perfis Equilibrado e Performance Max, explica a instalação e apresenta os ajustes da Max. A página do MachCtrl reúne recursos, download e galeria.

## Desenvolvimento

Execute `python3 -m http.server 8000 --bind 127.0.0.1` na raiz e abra http://127.0.0.1:8000/. Use `?lang=pt` ou `?lang=en` para testar os idiomas. Não há etapa de compilação.

- O conteúdo em português fica em `index.html` e `machctrl.html`. As traduções ficam em `i18n.js`.
- `design.css` e `site.js` atendem às duas páginas. Fontes e imagens são locais.
- As quatro paisagens WebP vêm dos wallpapers 5, 11, 4 e 10 do builder.
- Ao substituir a ISO no Drive, atualize também o link, a data e a descrição da versão nos dois idiomas. O site não gera nem publica ISOs.
