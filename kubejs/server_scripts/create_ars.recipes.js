// The way into Ars Nouveau passes through Create: the Imbuement Chamber, the first step towards
// Source gems, needs Create parts from the Last Quarry besides its gold.
// Checked against Ars Nouveau 5.13.3: re-check after updates.
;(() => {
  // Ars' own recipe ID: the worn notebook finds the chamber's crafting page by it.
  const CHAMBER_RECIPE = 'ars_nouveau:imbuement_chamber'

  ServerEvents.recipes(event => {
    event.remove({ id: CHAMBER_RECIPE })
    event.custom({
      type: 'minecraft:crafting_shaped',
      category: 'misc',
      key: {
        A: { item: 'create:andesite_alloy' },
        C: { item: 'create:cogwheel' },
        G: { tag: 'c:ingots/gold' },
        P: { item: 'ars_nouveau:archwood_planks' }
      },
      pattern: ['PGP', 'ACA', 'PGP'],
      result: { count: 1, id: 'ars_nouveau:imbuement_chamber' }
    }).id(CHAMBER_RECIPE)
  })
})()
