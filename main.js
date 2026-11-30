// const scene=new THREE.Scene();
// const camera=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000)

// // camera.position.z=5;
// camera.position.set(0, -5, 5);
// // camera.lookAt(scene.position); // ensures camera points to the scene center
// camera.lookAt(0, 0, 0);

// const renderer=new THREE.WebGLRenderer();
// renderer.setSize(window.innerWidth,window.innerHeight);
// document.body.appendChild(renderer.domElement);

// const Loader = new THREE.TextureLoader();
// const floorTexture = Loader.load("https://t3.ftcdn.net/jpg/01/63/88/10/360_F_163881016_H2HzI9JD4JbZVPCVMu6X3Vy91HLSVGqd.jpg");



// const floorGeometry = new THREE.PlaneGeometry(11, 9);
// const floorMaterial = new THREE.MeshBasicMaterial({ map: floorTexture });
// const floor = new THREE.Mesh(floorGeometry, floorMaterial);
// // floor.rotation.x = -Math.PI / 2;//for roataing the floor in the floor shape
// scene.add(floor);


// //backwal
// const b_wallTexture=Loader.load("https://tse3.mm.bing.net/th/id/OIP.Uiy-hhnSrIGt9nCsAWahpgHaE8?pid=Api&P=0&h=180");
// const b_wall_geo=new THREE.PlaneGeometry(11,9);
// const b_wall_material=new THREE.MeshBasicMaterial({map:b_wallTexture,side: THREE.DoubleSide})
// const b_wall=new THREE.Mesh(b_wall_geo,b_wall_material);
// b_wall.position.set(0, 4.5, -4.5); 


// scene.add(b_wall);
// function animate() {
//     requestAnimationFrame(animate);
//     renderer.render(scene, camera);
// }

// animate();

  
// import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.164/examples/jsm/loaders/GLTFLoader.js';

// Scene, Camera, Renderer
import * as THREE from 'https://cdn.skypack.dev/three@0.129.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.skypack.dev/three@0.129.0/examples/jsm/loaders/GLTFLoader.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
camera.position.set(0, 2,5);
camera.lookAt(0, 0.9, 0);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const loader = new THREE.TextureLoader();
//  Walls
const wall_text=loader.load("https://media.istockphoto.com/id/1422642328/photo/white-concrete-texture-polished-wall-background-grey-retro-plain-color-cement-crack-have-sand.jpg?s=612x612&w=0&k=20&c=qwtKVuA_8nh4zqmRArfE33KEZlHxry8bLBIDJpF_tRs=");
const wallMat = new THREE.MeshStandardMaterial({map:wall_text});

const backWall = new THREE.Mesh(new THREE.PlaneGeometry(10,5), wallMat);
backWall.position.set(0,2.5,-5);
scene.add(backWall);

const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(10,5), wallMat);
leftWall.rotation.y = Math.PI/2;//90
leftWall.position.set(-5,2.5,0);
scene.add(leftWall);

const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(10,5), wallMat);
rightWall.rotation.y = -Math.PI/2;
rightWall.position.set(5,2.5,0);
scene.add(rightWall);

// 3️⃣ Floor with Texture

const floorTexture = loader.load("https://images.freecreatives.com/wp-content/uploads/2016/06/Red-stone-floor-texture-design.jpg"); // replace with your wood texture


const floorMat = new THREE.MeshStandardMaterial({map:floorTexture});
const floor = new THREE.Mesh(new THREE.PlaneGeometry(10,10), floorMat);
floor.rotation.x = -Math.PI/2;//90
scene.add(floor);

// Painting on Wall_middle
const paintingTexture = loader.load("https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg/330px-Mona_Lisa%2C_by_Leonardo_da_Vinci%2C_from_C2RMF_retouched.jpg"); // replace with your painting image
const paintingMat = new THREE.MeshBasicMaterial({map: paintingTexture});
const painting = new THREE.Mesh(new THREE.PlaneGeometry(2,3), paintingMat);
painting.position.set(-3,3,-4.9); // slight offset from back wall
scene.add(painting);


const loader_2=new GLTFLoader();
loader_2.load('models/scene copy.gltf', function(gltf){
  //it runs automatically after the model is successfully loaded.
  // //(path,callback function[after loading the model insdei it function it is stored]])
  const model = gltf.scene;//glft inside many r there lights nd mehses, we take scene from that
  model.scale.set(0.5, 0.5, 0.5);
  model.position.set(0, 0, 0);
  scene.add(model);
});

//Table
const table_texture=loader.load("https://t3.ftcdn.net/jpg/09/04/74/88/360_F_904748852_arIWUgQkRvMzxRENUGH0LeUB9MaPU68K.jpg");
const table_geo=new THREE.BoxGeometry(3,2,2)
const table_mat=new THREE.MeshStandardMaterial({map:table_texture})
const table=new THREE.Mesh(table_geo,table_mat);
table.position.x=3
scene.add(table);

//lamp
const lamp_texture=loader.load("https://www.shutterstock.com/image-photo/lamp-shade-texture-260nw-213887551.jpg")
const lamp_geo=new THREE.CylinderGeometry(0.2,0.5,3);
const lamp_mat=new THREE.MeshStandardMaterial({map:lamp_texture});
const lamp=new THREE.Mesh(lamp_geo,lamp_mat);
lamp.position.x=2
scene.add(lamp);




//table_2
const table_2_text=loader.load("https://www.maspar.com/cdn/shop/files/bedsheet_19_44968_4_1200x.jpg?v=1753251094")
const table_2_geo=new THREE.BoxGeometry(3,2,5)
const table_2_mat=new THREE.MeshStandardMaterial({map:table_2_text});
const table_2=new THREE.Mesh(table_2_geo,table_2_mat);
table_2.position.x=-3

scene.add(table_2)

//pillow
const pillow_text=loader.load("https://www.maspar.com/cdn/shop/files/bedsheet_19_44968_4_1200x.jpg?v=1753251094")
const pillow_geo=new THREE.BoxGeometry(1.3,0.5,0.5)
const pillow_mat=new THREE.MeshBasicMaterial({map:pillow_text,wireframe:true});
const pillow=new THREE.Mesh(pillow_geo,pillow_mat);
pillow.position.x=-3
pillow.position.y=1.2
pillow.position.z=1
scene.add(pillow)




//curtain
const curtian_text=loader.load("https://png.pngtree.com/thumb_back/fw800/background/20231014/pngtree-vibrant-theater-stage-captivating-red-curtain-texture-image_13638744.png")

const curtain_geo=new THREE.BoxGeometry(2,1.7,1)
const curtain_mat=new THREE.MeshBasicMaterial({map:curtian_text});
const curtain=new THREE.Mesh(curtain_geo,curtain_mat)
curtain.position.y=2.3
curtain.position.x=0.6
scene.add(curtain)



// Lights
const ambientLight = new THREE.AmbientLight(0x404040,2.5);
scene.add(ambientLight);



const spotlight=new THREE.SpotLight(0x404040,1.5)
scene.add(spotlight)


// Render Loop
function animate(){
    requestAnimationFrame(animate);
    renderer.render(scene,camera);
}
animate();

//human
// //custian
// const curtain_text=loader.load("https://www.shutterstock.com/image-illustration/black-modern-curtain-fabric-background-260nw-591303833.jpg")
// const curtain_geo=new THREE.SphereGeometry(0.6);
// const curtain_mat=new THREE.MeshBasicMaterial({map:curtain_text});
// const curtain=new THREE.Mesh(curtain_geo,curtain_mat);
// curtain.position.y=2.4;
// scene.add(curtain);
// //body
// const body_geo=new THREE.CylinderGeometry(0.5,0.6,2);
// const body_mat=new THREE.MeshBasicMaterial({color:"Red"});
// const body=new THREE.Mesh(body_geo,body_mat);
// body.position.y=1
// scene.add(body);
// // Arms (hanging down)
// const arm_geo = new THREE.CylinderGeometry(0.1, 0.1, 1.5, 32);
// const arm_mat = new THREE.MeshBasicMaterial({ color: "red" });

// // Left Arm
// const leftArm = new THREE.Mesh(arm_geo, arm_mat);
// leftArm.position.set(-0.7, 1.5, 0); // attach near shoulder
// leftArm.rotation.z = Math.PI / 2; // rotate so it points downward
// scene.add(leftArm);





// // Right Arm
// const rightArm = new THREE.Mesh(arm_geo, arm_mat);
// rightArm.position.set(0.7, 1.5, 0);
// rightArm.rotation.z = -Math.PI / 2; // rotate downward
// scene.add(rightArm);




// // 6️⃣ 3D Model / Man Standing
// const loaderGLTF = new GLTFLoader();
// loaderGLTF.load('path/to/man_model.glb', function(gltf){
//     const man = gltf.scene;
//     man.scale.set(1,1,1);
//     man.position.set(0,0,0);
//     scene.add(man);
// });
