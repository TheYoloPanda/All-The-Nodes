// A zombified piglin's golden sword would keep a Nether gold farm going after its gold drops were
// taken out of the loot table: salvaged or smelted, the sword is gold. The sword stays in its hand
// and no longer drops.
const MobEquipmentSlot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')

EntityEvents.spawned('minecraft:zombified_piglin', event => {
  event.entity.setDropChance(MobEquipmentSlot.MAINHAND, 0)
})
