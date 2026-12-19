// The Prowler and the Watcher drop redstone, and an Ancient Factory holds only a few of them. The first
// tag keeps them out of mob jars, soul gems and soul vials; the second stops Drygmies from copying
// the drops of one that is still alive. Draconic Evolution's Stabilized Spawner has its own list:
// spawnerList in config/brandon3055/DraconicEvolution.cfg.
ServerEvents.tags('entity_type', event => {
  const FACTORY_GUARDS = ['cataclysm:the_prowler', 'cataclysm:the_watcher']
  event.add('c:capturing_not_supported', FACTORY_GUARDS)
  event.add('ars_nouveau:drygmy_blacklist', FACTORY_GUARDS)
})
