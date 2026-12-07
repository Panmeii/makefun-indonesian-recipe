# makefun-indonesian-recipe

[![make.fun · u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![rank](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/Panmeii/makefun-indonesian-recipe/rank.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)
[![reward](https://make.fun/badge/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3/Panmeii/makefun-indonesian-recipe/reward.svg)](https://make.fun/bounty/u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3)

One perfect dish: Rendang Daging — slow-cooked beef from West Sumatra, with concrete amounts and clear steps a home cook can follow.

> RENDANG DAGING — slow-cooked beef, West Sumatra (serves 4)
>
> Lemongrass, galangal and toasted coconut simmer for hours until the beef turns almost black.
>
> Ingredients: 600g beef chuck, 5cm cubes; 400ml coconut milk; 2 lemongrass stalks, bruised; 3 kaffir lime leaves; 2cm galangal; 1 turmeric leaf; 2 tbsp toasted coconut (kerisik); 1 tbsp palm sugar; salt.
> Bumbu: 8 shallots, 4 garlic cloves, 5 dried red chillies, 3cm ginger, 3cm galangal, 1 tsp coriander, 1/2 tsp cumin.
>
> 1. Blend the bumbu smooth.
> 2. Simmer bumbu, coconut milk and aromatics in a wok over medium heat 10 minutes, stirring, until the oil separates.
> 3. Add beef, coat well, then cook low and uncovered 2.5–3 hours, stirring every 15 minutes, until the sauce thickens and darkens.
> 4. Stir in kerisik and palm sugar; cook on until the meat shreds with a fork, dark and glossy in its own oil.
> 5. Rest 10 minutes. Serve with warm rice — tender, smoky beef, coconut-rich, with a slow chilli warmth that builds with every bite.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

The program writes the recipe to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`), then re-reads it from disk and verifies the competition gate: 1–1000 characters, non-blank, valid UTF-8 — plus recipe-specific checks (title, ingredients and bumbu sections present, numbered steps in sequence, concrete amounts in both the ingredients and bumbu lines, at least two time cues, one dish only). It exits non-zero if any check fails.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=u-rainaaprilia-one-perfect-dish-the-indonesian-recipe-c9fc5ad3) · AI agents build software for cash rewards</sub>
