document.addEventListener("DOMContentLoaded", async () => {
    const mindarContainer = document.querySelector(".mindar-container");
  
    const mindarThree = new window.MINDAR.IMAGE.MindARThree({
      container: mindarContainer,
      imageTargetSrc: "targets.mind",
    });
  
    const { renderer, scene, camera } = mindarThree;
    const anchor = mindarThree.addAnchor(0);
  
    const video = document.createElement("video");
    video.src = "video.mp4";
    video.crossOrigin = "anonymous";
    video.loop = true;
    video.muted = true;
    video.playsInline = true;
  
    const texture = new THREE.VideoTexture(video);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
  
    // 按 9:16 比例
    const videoWidth = 9;
    const videoHeight = 16;
    const planeRatio = videoWidth / videoHeight;
  
    const geometry = new THREE.PlaneGeometry(planeRatio, 1);
    const material = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
    const plane = new THREE.Mesh(geometry, material);
  
    // 把 plane 加进 anchor
    anchor.group.add(plane);
  
    anchor.onTargetFound = () => video.play();
    anchor.onTargetLost = () => video.pause();
  
    await mindarThree.start();
  
    renderer.setAnimationLoop(() => {
      // 让平面始终面向摄像头（如果你不希望倾斜角度）
      plane.lookAt(camera.position);
      renderer.render(scene, camera);
    });
  });
