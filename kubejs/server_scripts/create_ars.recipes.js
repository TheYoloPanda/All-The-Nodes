// The way into Ars Nouveau passes through Create: the Imbuement Chamber, the first step towards
// Source gems, needs Create parts from the Last Quarry besides its gold.
// Checked against Ars Nouveau 5.13.3: re-check after updates.
;(() => {
  const RECIPE_ROOT = 'kubejs:create_ars'

  ServerEvents.recipes(event => {
    event.remove({ id: 'ars_nouveau:imbuement_chamber' })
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
    }).id(`${RECIPE_ROOT}/crafting/imbuement_chamber`)
  })
})()
