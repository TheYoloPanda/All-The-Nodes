// Slag n' Embers melts a crafted item back into the metal of its recipe. These three can also be had
// without any metal, so the melter refuses them: maps from the Cartographer, the Disintegration
// tablet from the Shady Wizard and carrots turned golden by an infusion.
ServerEvents.tags('item', event => {
  event.add('slag:recycling_blacklist', [
    'minecraft:map',
    'minecraft:golden_carrot',
    'ars_nouveau:ritual_disintegration'
  ])
})
