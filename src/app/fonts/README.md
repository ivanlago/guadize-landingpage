# Fontes Termina

Esta pasta contém os arquivos de fonte Termina que devem ser adicionados manualmente.

## Como adicionar as fontes

1. Baixe a fonte Termina do site oficial: https://www.fortfoundry.com/fonts/termina
2. Extraia os arquivos de fonte
3. Converta para formato WOFF2 (recomendado) ou use os arquivos fornecidos
4. Adicione os seguintes arquivos nesta pasta:
   - `Termina-Regular.woff2` (peso 400)
   - `Termina-Medium.woff2` (peso 500)
   - `Termina-Bold.woff2` (peso 700)

## Alternativa: Usar outros formatos

Se você tiver apenas arquivos `.woff`, `.ttf` ou `.otf`, você pode:
- Converter para WOFF2 usando ferramentas online como https://cloudconvert.com/woff2-to-woff2
- Ou atualizar o caminho no arquivo `layout.tsx` para usar o formato disponível

## Estrutura esperada

```
src/app/fonts/
  ├── Termina-Regular.woff2
  ├── Termina-Medium.woff2
  └── Termina-Bold.woff2
```

