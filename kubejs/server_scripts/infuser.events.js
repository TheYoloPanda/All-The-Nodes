// The Infuser of Create: Enchantment Industry 2.4.2 calls a method that Apothic Enchanting 1.6.4 does
// not have, and fails as soon as it is placed. Until the pack ships a version that fixes it (2.5.3 or
// later) it has no recipe, and the recipe viewers hide both the block and the category only it can
// work. Apothic's own infusions at the enchanting table are not affected.
ServerEvents.recipes(event => {
  event.remove({ id: 'create_enchantment_industry:crafting/infuser' })
})

ServerEvents.tags('item', event => {
  event.add('c:hidden_from_recipe_viewers', 'create_enchantment_industry:infuser')
})

RecipeViewerEvents.removeCategories(event => {
  event.remove('create_enchantment_industry:infusing')
})
