// Outcrops replace the real ore in the Traces of every family except coal, iron, copper and zinc.
// They look like the ore under a weathered crust and drop 1-2 bits (loot tables in
// kubejs/data/kubejs/loot_table/blocks), so a Trace hints at the node without paying out the ore.
// tool: the tier the original ore needs, as the server reports it ('netherite' = incorrect even for diamond).
const TRACE_OUTCROPS = [
  { id: 'gold_outcrop', displayName: 'Gold Outcrop', ore: 'minecraft:block/gold_ore', stone: 'stone', tool: 'iron' },
  { id: 'deepslate_gold_outcrop', displayName: 'Deepslate Gold Outcrop', ore: 'minecraft:block/deepslate_gold_ore', stone: 'deepslate', tool: 'iron' },
  { id: 'nether_gold_outcrop', displayName: 'Nether Gold Outcrop', ore: 'minecraft:block/nether_gold_ore', stone: 'nether_gold', tool: 'any' },
  { id: 'diamond_outcrop', displayName: 'Diamond Outcrop', ore: 'minecraft:block/diamond_ore', stone: 'stone', tool: 'iron' },
  { id: 'deepslate_diamond_outcrop', displayName: 'Deepslate Diamond Outcrop', ore: 'minecraft:block/deepslate_diamond_ore', stone: 'deepslate', tool: 'iron' },
  { id: 'redstone_outcrop', displayName: 'Redstone Outcrop', ore: 'minecraft:block/redstone_ore', stone: 'stone', tool: 'iron' },
  { id: 'deepslate_redstone_outcrop', displayName: 'Deepslate Redstone Outcrop', ore: 'minecraft:block/deepslate_redstone_ore', stone: 'deepslate', tool: 'iron' },
  { id: 'emerald_outcrop', displayName: 'Emerald Outcrop', ore: 'minecraft:block/emerald_ore', stone: 'stone', tool: 'iron' },
  { id: 'deepslate_emerald_outcrop', displayName: 'Deepslate Emerald Outcrop', ore: 'minecraft:block/deepslate_emerald_ore', stone: 'deepslate', tool: 'iron' },
  { id: 'lapis_outcrop', displayName: 'Lapis Outcrop', ore: 'minecraft:block/lapis_ore', stone: 'stone', tool: 'stone' },
  { id: 'deepslate_lapis_outcrop', displayName: 'Deepslate Lapis Outcrop', ore: 'minecraft:block/deepslate_lapis_ore', stone: 'deepslate', tool: 'stone' },
  { id: 'nether_quartz_outcrop', displayName: 'Nether Quartz Outcrop', ore: 'minecraft:block/nether_quartz_ore', stone: 'nether', tool: 'any' },
  { id: 'bort_outcrop', displayName: 'Bort Outcrop', ore: 'silentgear:block/bort_ore', stone: 'stone', tool: 'iron' },
  { id: 'deepslate_bort_outcrop', displayName: 'Deepslate Bort Outcrop', ore: 'silentgear:block/deepslate_bort_ore', stone: 'deepslate', tool: 'iron' },
  { id: 'mithril_outcrop', displayName: 'Mithril Outcrop', ore: 'irons_spellbooks:block/mithril_ore', stone: 'stone', tool: 'netherite' },
  { id: 'deepslate_mithril_outcrop', displayName: 'Deepslate Mithril Outcrop', ore: 'irons_spellbooks:block/deepslate_mithril_ore', stone: 'deepslate', tool: 'netherite' },
  { id: 'silver_outcrop', displayName: 'Silver Outcrop', ore: 'occultism:block/silver_ore', stone: 'stone', tool: 'iron' },
  { id: 'deepslate_silver_outcrop', displayName: 'Deepslate Silver Outcrop', ore: 'occultism:block/silver_ore_deepslate', stone: 'deepslate', tool: 'iron' },
  { id: 'sapphire_outcrop', displayName: 'Sapphire Outcrop', ore: 'iceandfire:block/sapphire_ore', stone: 'stone', tool: 'iron' },
  { id: 'overworld_draconium_outcrop', displayName: 'Draconium Outcrop', ore: 'draconicevolution:block/overworld_draconium_ore', stone: 'stone', tool: 'any' },
  { id: 'deepslate_draconium_outcrop', displayName: 'Deepslate Draconium Outcrop', ore: 'draconicevolution:block/deepslate_draconium_ore', stone: 'deepslate', tool: 'any' },
  { id: 'nether_draconium_outcrop', displayName: 'Nether Draconium Outcrop', ore: 'draconicevolution:block/nether_draconium_ore', stone: 'nether', tool: 'any' },
  { id: 'end_draconium_outcrop', displayName: 'End Draconium Outcrop', ore: 'draconicevolution:block/end_draconium_ore', stone: 'end', tool: 'any' },
  { id: 'crimson_iron_outcrop', displayName: 'Crimson Iron Outcrop', ore: 'silentgear:block/crimson_iron_ore', stone: 'nether', tool: 'iron' },
  { id: 'blackstone_crimson_iron_outcrop', displayName: 'Blackstone Crimson Iron Outcrop', ore: 'silentgear:block/blackstone_crimson_iron_ore', stone: 'nether', tool: 'iron' },
  { id: 'azure_silver_outcrop', displayName: 'Azure Silver Outcrop', ore: 'silentgear:block/azure_silver_ore', stone: 'end', tool: 'netherite' },
  { id: 'ancient_debris_outcrop', displayName: 'Ancient Debris Outcrop', ore: 'minecraft:block/ancient_debris_side', stone: 'ancient_debris', tool: 'diamond' }
]

// Hardness, blast resistance and sound of the vanilla ore in that stone.
const OUTCROP_STONES = {
  stone: { hardness: 3.0, resistance: 3.0, sound: 'stone' },
  deepslate: { hardness: 4.5, resistance: 3.0, sound: 'deepslate' },
  nether: { hardness: 3.0, resistance: 3.0, sound: 'nether_ore' },
  nether_gold: { hardness: 3.0, resistance: 3.0, sound: 'nether_gold_ore' },
  end: { hardness: 3.0, resistance: 9.0, sound: 'stone' },
  ancient_debris: { hardness: 30.0, resistance: 1200.0, sound: 'ancient_debris' }
}

const OUTCROP_TOOL_TAGS = {
  any: [],
  stone: ['minecraft:needs_stone_tool'],
  iron: ['minecraft:needs_iron_tool'],
  diamond: ['minecraft:needs_diamond_tool'],
  netherite: ['minecraft:needs_diamond_tool', 'minecraft:incorrect_for_diamond_tool']
}

StartupEvents.registry('block', event => {
  TRACE_OUTCROPS.forEach(outcrop => {
    const stone = OUTCROP_STONES[outcrop.stone]
    const block = event.create(outcrop.id)
      .displayName(outcrop.displayName)
      .parentModel('kubejs:block/outcrop')
      .textures({ ore: outcrop.ore, overlay: 'kubejs:block/outcrop_overlay' })
      .renderType('cutout')
      .soundType(stone.sound)
      .hardness(stone.hardness)
      .resistance(stone.resistance)
      .requiresTool(true)
      .tagBlock('minecraft:mineable/pickaxe')
    OUTCROP_TOOL_TAGS[outcrop.tool].forEach(tag => block.tagBlock(tag))
  })
})
