// Create counts every wool block as a windmill sail, which would skip the halved White Sail
// recipe in create_power.recipes.js. Only Create's own sails and sail frames stay.
// Checked against Create 6.0.10: re-check after updates.
ServerEvents.tags('block', event => {
  event.remove('create:windmill_sails', '#minecraft:wool')
})
