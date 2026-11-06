// Depleting nodes stay where they spawned: only a Stabilizer and a pickaxe take one away.
// kubejs:guarded_nodes gets the KubeJS natural and Certus nodes from their builders; the
// native ones are listed here. Infinite nodes stay out, movable and breakable like CRA's own.
const NATIVE_NODES = [
  'createreautomated:copper_node',
  'createreautomated:zinc_node',
  'createreautomated:iron_node',
  'createreautomated:gold_node',
  'createreautomated:diamond_node',
  'createreautomated:deepslate_copper_node',
  'createreautomated:deepslate_zinc_node',
  'createreautomated:deepslate_iron_node',
  'createreautomated:deepslate_gold_node',
  'createreautomated:deepslate_diamond_node',
  'createreautomated:nether_gold_node',
  'createreautomated:nether_quartz_node',
  'createreautomated:ancient_debris_node'
]

// c:relocation_not_supported: Create contraptions, Building Gadgets cut-paste, AE2 Spatial IO,
// Ars Nouveau. simulated:non_movable: Aeronautics assemblies. create:non_breakable: drills,
// saws and rollers, still or on contraptions, and the Offroad borehead. minecraft:wither_immune:
// the Wither and its skulls. ae2:blacklisted/annihilation_plane: AE2's Annihilation Plane.
const GUARD_TAGS = [
  'c:relocation_not_supported',
  'simulated:non_movable',
  'create:non_breakable',
  'minecraft:wither_immune',
  'ae2:blacklisted/annihilation_plane'
]

ServerEvents.tags('block', event => {
  NATIVE_NODES.forEach(block => event.add('kubejs:guarded_nodes', block))
  GUARD_TAGS.forEach(tag => event.add(tag, '#kubejs:guarded_nodes'))
})
