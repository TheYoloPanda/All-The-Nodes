// Merchants must not sell limited resources: villagers, wandering traders and the ones that are no
// villagers at all, like the Apothecarist of Iron's Spells. Trade listings are opaque lambdas, so
// the offers are filtered once rolled: when a player interacts with a merchant, before its trading
// screen opens, every offer whose result is denied is removed. Iron, copper, coal and emeralds
// pass, like the zombie's iron and the villagers' own currency.
const Merchant = Java.loadClass('net.minecraft.world.item.trading.Merchant')

const DENIED_TRADE_RESULT = /diamond|netherite|golden_|gold_|lapis|quartz|fluix|redstone|glistering_melon_slice|bell$|compass|clock|ancient_debris/
// AE2's meteorite compass only points at meteorites. It is the Fluix Researcher's one level 1
// trade left, and without it the villager could never level up.
const ALLOWED_TRADE_RESULT = /^ae2:meteorite_compass$/

// Shared with the server side through global, so a test command can run the same rule.
global.stripLimitedOffers = merchant => {
  const offers = merchant.getOffers()
  const before = offers.size()
  offers.removeIf(offer => {
    const id = String(offer.getResult().id)
    return DENIED_TRADE_RESULT.test(id) && !ALLOWED_TRADE_RESULT.test(id)
  })
  return before - offers.size()
}

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.PlayerInteractEvent$EntityInteract', event => {
  const target = event.getTarget()
  if (!event.getLevel().isClientSide() && target instanceof Merchant) {
    global.stripLimitedOffers(target)
  }
})
