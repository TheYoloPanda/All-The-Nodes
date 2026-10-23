// Deployers and other fake players, and the Building Gadgets Destruction and Exchanging gadgets,
// break blocks through the player break event and read none of the guard tags.
const GADGET_PREFIX = 'buildinggadgets2:gadget_'

BlockEvents.broken(event => {
  const player = event.player
  if (!event.block.hasTag('kubejs:guarded_nodes')) return
  if (player.isFake()
    || player.mainHandItem.id.startsWith(GADGET_PREFIX)
    || player.offHandItem.id.startsWith(GADGET_PREFIX)) {
    event.cancel()
  }
})
