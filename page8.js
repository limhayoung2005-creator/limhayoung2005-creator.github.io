const recommendationPage = document.querySelector('#p8');
const productReveal = document.createElement('div');
productReveal.className = 'page8-product-reveal';
productReveal.setAttribute('aria-hidden', 'true');

const productSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
productSvg.setAttribute('viewBox', '0 0 1492 1055');
productSvg.setAttribute('preserveAspectRatio', 'none');

const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
const products = [
  {
    name: 'serum',
    path: 'M 756 220 Q 749 214 758 207 L 854 190 Q 880 188 889 207 L 894 217 L 866 225 L 866 248 Q 887 254 889 275 L 891 340 Q 919 348 925 375 L 929 624 Q 929 655 900 661 L 799 656 Q 773 653 773 627 L 772 380 Q 772 357 795 348 L 797 274 Q 799 251 820 246 L 820 229 Z'
  },
  {
    name: 'cream',
    path: 'M 953 420 Q 963 405 984 402 L 1159 409 Q 1184 412 1192 431 L 1199 465 Q 1200 487 1180 500 L 1177 642 Q 1175 665 1154 669 L 982 666 Q 950 665 946 644 L 946 504 Q 933 497 934 481 L 938 442 Q 940 428 953 420 Z'
  }
];

products.forEach(({ name, path }) => {
  const clip = document.createElementNS('http://www.w3.org/2000/svg', 'clipPath');
  clip.setAttribute('id', `page8-product-${name}`);
  clip.setAttribute('clipPathUnits', 'userSpaceOnUse');
  const clipPath = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  clipPath.setAttribute('d', path);
  clip.append(clipPath);
  defs.append(clip);
});

productSvg.append(defs);
products.forEach(({ name, path }, index) => {
  const cover = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  cover.setAttribute('d', path);
  cover.setAttribute('fill', '#fff');
  productSvg.append(cover);

  const image = document.createElementNS('http://www.w3.org/2000/svg', 'image');
  image.setAttribute('href', 'images/08.png');
  image.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', 'images/08.png');
  image.setAttribute('width', '1492');
  image.setAttribute('height', '1055');
  image.setAttribute('clip-path', `url(#page8-product-${name})`);
  image.style.setProperty('--product-delay', `${index * 0.12}s`);
  image.classList.add('page8-product-reveal__item');
  productSvg.append(image);
});

productReveal.append(productSvg);
recommendationPage.append(productReveal);

const productTrigger = document.createElement('button');
productTrigger.type = 'button';
productTrigger.className = 'hot page8-product-trigger';
productTrigger.setAttribute('aria-label', '화장품을 오른쪽에서 등장시키기');
productTrigger.title = '클릭해서 화장품 보기';
Object.assign(productTrigger.style, {
  left: '48%',
  top: '14%',
  width: '48%',
  height: '51%'
});
productTrigger.onclick = () => {
  recommendationPage.classList.remove('products-visible');
  void recommendationPage.offsetWidth;
  recommendationPage.classList.add('products-visible');
};
recommendationPage.append(productTrigger);
