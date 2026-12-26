// DALZON CITY — lightweight pedestrian population for mobile devices.
export function createCityLife(scene, THREE) {
  const palettes = [
    [0x176b78, 0xe8dfcf, 0x30343b, 0x6b4939],
    [0xe77a32, 0x243c72, 0xd8a044, 0x4b3028],
    [0x657b45, 0xc9b27c, 0x3a3932, 0x67452f],
    [0x42a6a2, 0x253c64, 0x6b4939, 0x33251f],
    [0x873f50, 0xd4bd91, 0x343b4b, 0x50362c],
    [0xe5ad35, 0x315c91, 0xece5d7, 0x392a22],
    [0x477b55, 0x73533e, 0xb47c4d, 0x2e251f],
    [0xb9dce5, 0x397e9d, 0x26384a, 0x51372b],
    [0x8c4f91, 0xe3bd8e, 0x344f68, 0x3c2b23],
    [0xc85f45, 0xead9b9, 0x394b3d, 0x30241e]
  ];
  const material = color => new THREE.MeshStandardMaterial({ color, roughness: 0.86 });
  const pedestrians = [];
  const positions = [
    [-10, -12], [12, -18], [-42, 8], [42, 15], [-75, -35],
    [78, 40], [-110, 70], [112, -72], [-145, 20], [145, -15],
    [-28, 82], [35, -92], [-88, -105], [92, 110], [0, 145], [0, -145]
  ];
  positions.forEach(([x, z], index) => {
    const colors = palettes[index % palettes.length];
    const group = new THREE.Group();
    const skin = material(colors[3]);
    const shirt = material(colors[0]);
    const trousers = material(colors[1]);
    const shoes = material(colors[2]);
    const hair = material(index % 3 === 0 ? 0x211b19 : 0x30231d);\n    const eye = material(0x171717);\n    const white = material(0xf4eee2);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.27, 0.48, 3, 7), shirt);
    torso.position.y = 1.08; torso.castShadow = true; group.add(torso);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 10, 8), skin);
    head.position.y = 1.78; head.castShadow = true; group.add(head);\n    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.09, 0.18, 8), skin); neck.position.y = 1.52; group.add(neck);\n    for (const side of [-1, 1]) { const ear = new THREE.Mesh(new THREE.SphereGeometry(0.055, 7, 6), skin); ear.position.set(side * 0.185, 1.78, 0); group.add(ear); const eyeball = new THREE.Mesh(new THREE.SphereGeometry(0.035, 7, 6), white); eyeball.position.set(side * 0.075, 1.81, 0.17); group.add(eyeball); const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 5), eye); pupil.position.set(side * 0.075, 1.81, 0.201); group.add(pupil); }\n    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035, 7, 6), skin); nose.scale.set(0.8, 1.1, 1.25); nose.position.set(0, 1.75, 0.19); group.add(nose);
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.195, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2.4), hair);
    cap.position.y = 1.83; group.add(cap);
    const legs = [];
    for (const side of [-1, 1]) {
      const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.105, 0.43, 3, 6), trousers);
      leg.position.set(side * 0.13, 0.48, 0); group.add(leg); legs.push(leg);
      const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.19, 0.09, 0.28), shoes);
      shoe.position.set(side * 0.13, 0.13, -0.045); group.add(shoe);
      const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.39, 3, 6), skin);
      arm.position.set(side * 0.34, 1.12, 0); arm.rotation.z = side * -0.12; group.add(arm);\n      const sleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.19, 3, 6), shirt); sleeve.position.set(side * 0.32, 1.34, 0); sleeve.rotation.z = side * -0.12; group.add(sleeve);
    }
    group.position.set(x, 0, z);
    group.rotation.y = (index % 4) * Math.PI / 2;
    scene.add(group);
    pedestrians.push({ group, legs, phase: index * 0.8, originX: x, originZ: z, index });
  });
  return {
    update(dt, elapsed) {
      for (const person of pedestrians) {
        const t = elapsed * 0.55 + person.phase;
        person.group.position.x = person.originX + Math.sin(t) * 1.15;
        person.group.position.z = person.originZ + Math.cos(t * 0.7) * 0.85;
        person.group.rotation.y = Math.atan2(Math.cos(t), -Math.sin(t * 0.7));
        person.legs[0].rotation.x = Math.sin(t * 2.3) * 0.22;
        person.legs[1].rotation.x = -Math.sin(t * 2.3) * 0.22;
      }
    },
    count: pedestrians.length
  };
}
