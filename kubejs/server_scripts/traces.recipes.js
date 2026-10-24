// The Trace Finder is a first-hour tool: it costs Last Quarry materials and a spyglass (copper and
// amethyst) instead of brass, an electron tube and a compass, which need gold, quartz and redstone.
// Checked against Create ReAutomated: Traces 0.3.0: re-check after updates.
;(() => {
  const RECIPE_ROOT = 'kubejs:traces'

  ServerEvents.recipes(event => {
    event.remove({ id: 'createreautomatedtraces:trace_finder' })
    event.custom({
      type: 'minecraft:crafting_shaped',
      category: 'equipment',
      key: {
        A: { item: 'create:andesite_alloy' },
        C: { tag: 'c:ingots/copper' },
        G: { item: 'create:cogwheel' },
        S: { item: 'minecraft:spyglass' }
      },
      pattern: ['CSC', 'CAC', 'CGC'],
      result: { count: 1, id: 'createreautomatedtraces:trace_finder' }
    }).id(`${RECIPE_ROOT}/crafting/trace_finder`)
  })
})()
