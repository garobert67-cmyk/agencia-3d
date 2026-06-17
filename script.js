import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
gsap.registerPlugin(ScrollTrigger,SplitText,ScrollSmoother);



 //scroll-smother

if (window.innerWidth > 768) {
    ScrollSmoother.create({
        smooth: 2,
    });
}

 

//Primeiramente iremos colocar o Vidoe do BG para ser executado no JS de forma assincrona. 
// no video podemos usar o atributo src e atribuir ele ao event listener load(conteudo inteiro da pg carregado).
/* window.addEventListener("load", ()=>{
    const videoFot = document.querySelector('footer video')
    const videoBg = document.querySelector('.hero video');
    videoBg.src = "https://res.cloudinary.com/dfmw9ho24/video/upload/v1781611484/0524_tywxsk.mov";
    videoBg.autoplay = true;
    videoFot.src = "https://res.cloudinary.com/dfmw9ho24/video/upload/v1781611476/0524_1_wzmusp.mov";
    videoFot.autoplay = true;

    }); */

/* window.addEventListener("load", () => {
    const videoFot = document.querySelector('footer video');
    const videoBg = document.querySelector('.hero video');

    // Hero video
    videoBg.src = "https://res.cloudinary.com/dfmw9ho24/video/upload/v1781611484/0524_tywxsk.mp4";
    videoBg.load(); // força o browser a reconhecer o novo src
    videoBg.play().catch(() => {}); // iOS exige .play() explícito

    // Footer video
    videoFot.src = "https://res.cloudinary.com/dfmw9ho24/video/upload/v1781611476/0524_1_wzmusp.mp4";
    videoFot.load();
    videoFot.play().catch(() => {});
}); */


//IREMOS AGORA CRIAR AS ANIMAÇÕES DO RETANGULO E DA SEÇÃO 2-SEREMOS OBRIGADO A USAR A LINHA DO TEMPO DO GSAP. O FAMOS TIME LINE
// Animação dos retangulos que irão descer
const tl = gsap.timeline({
    scrollTrigger: {       
        trigger: ".transicao",
        start: "0% 0%",
        end:"+=900",
        scrub: 3,
        pin: true,
    }
});
const retan = document.querySelectorAll(".retangulo div");
tl.to(retan, {
    y: 0,
    stagger: 0.3,    
});


tl.to(".secao2",{
    opacity:1,
    duration:0.8,
    
},"-=1")

//ANIMAÇÃO DOS TEXTOS DA SEÇÃO 2 
const split = new SplitText(".secao2 h2",{
    types:"chars",
    mask:"chars",
})

tl.from(split.chars,{
    y:100,
    stagger:0.05,
},"-=2")




// ANIMAÇÃO DOS CARDS PROJETOS
    gsap.to("#card1",{
    width:"100%",
    borderRadius:"0px",
    scrollTrigger:{
        trigger:".secao3",
        scrub:2,
        start:"0% 100%",
        end:"40% 100%",
       
        
    }
})
    gsap.to("#card2",{
    width:"100%",
    borderRadius:"0px",
    scrollTrigger:{
        trigger:"#card1",
        scrub:2,
        start:"50% top",
        end:"70% top",
    }
})
    gsap.to("#card3",{
    width:"100%",
    borderRadius:"0px",
    scrollTrigger:{
        trigger:"#card2",
        scrub:2,
        start:"50% top",
        end:"bottom top",
        
    }
})
    gsap.to("#card4",{
    width:"100%",
    borderRadius:"0px",
    scrollTrigger:{
        trigger:"#card3",
        scrub:2,
        start:"50% top",
        end:"200% top",
    }
})


// ANIMAÇÃO DA SECÃO 4

const linhadotempo = gsap.timeline({
    scrollTrigger: {
        trigger: ".transicao3d",
        end:"+=3000",
        scrub: 2,
    }
});

const textosSec4 = document.querySelectorAll("#sec4 h2") 


textosSec4.forEach((titulos) =>{
    const split2 = new SplitText(titulos,{
        types:"chars",
    })
    linhadotempo.from(split2.chars,{
        opacity:0,
        filter:"blur(20px)",
        stagger:{
            each:.2,
            from:"random",
        },
        
    });
    linhadotempo.to(split2.chars,{
        opacity:0,
        stagger:{
            each:.2,
            from:"random",
        },
        
    },"+=2");
});





////////////////////////////////-------THREE.JS------------------///////////////





// camera e cena 
const cena = new THREE.Scene();
cena.background = "transparent";
const cam = new THREE.PerspectiveCamera( 
    40, window.innerWidth / window.innerHeight,
     0.1, 1000
     );
cam.position.z = 10;



// LUZ
const direcional = new THREE.DirectionalLight("white",200);
const ambiente = new THREE.AmbientLight("white",100);
cena.add(ambiente)




//renderizador do canvas
 const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true});
renderer.setSize( window.innerWidth, window.innerHeight );
const sec4 =  document.querySelector(".divDiamante");
sec4.appendChild(renderer.domElement); 






// carregando o modelo 3D dentro no canvas


const loader = new GLTFLoader();

let diamante = null

loader.load("diamond.glb", (objeto)=> {

    diamante = objeto.scene;

    cena.add(diamante);
    if(window.innerWidth < 700){
        diamante.position.set(0, 1, 0);
    }
    diamante.position.set(0, 2.4, 0);
    diamante.scale.set(1, 1, 1);
const tl4 = gsap.timeline({
       scrollTrigger: {
        trigger:".transicao3d",
        scrub:2,
        end:"+=3000",
        pin:true
     }
})
    tl4.to(diamante.position,{
        y:0,
      
    })
    tl4.to(diamante.rotation,{
        x:4.4,
      
    })
    tl4.to(diamante.position,{
        z:11.4,
      
    })
    tl4.to("footer",{
        opacity:1,
        duration:0.3,
    },"-=.2")

});


 
// APLICANDO UM TEXTURA PARA QUE O OBJETO GERE UM REFLEXÃO NO NOSSO MODELO -> NO CASO CRIAMOS UM NOVO AMBINETE COM UMA IMAGEM SENDO TEXTURADA
 const txtloader = new THREE.TextureLoader();
txtloader.load('txt.webp',(texturaCarregada) => {
    texturaCarregada.mapping= THREE.EquirectangularReflectionMapping;
    const reflexo = new THREE.PMREMGenerator(renderer);
    const Amb = reflexo.fromEquirectangular(texturaCarregada).texture;
    cena.environment = Amb;
}); 

 function animate() {
  requestAnimationFrame(animate);
   if(diamante){
    diamante.rotation.y += 0.005;
   }
  renderer.render(cena,cam);
   
}

animate(); 







