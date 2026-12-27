// Stock photos from Pexels. Replace with your own: put files in public/images and use '/images/name.jpg'.
const px = (id: number, slug = '', w = 1200) => `https://images.pexels.com/photos/${id}/${slug || `pexels-photo-${id}`}.jpeg?auto=compress&cs=tinysrgb&w=${w}`
export const hero = px(34135423, 'free-photo-of-modern-apartment-building-at-sunset', 1920)
export const exteriors = [px(19963723, 'free-photo-of-apartment-building-and-clear-sky'), px(26902734, 'free-photo-of-exterior-of-a-building'), px(32126315, 'free-photo-of-modern-urban-high-rise-building-exterior')]
export const interiors = [px(8134754), px(7031578), px(7031410)]
export const landPhoto = px(2497637)
export const visitPhoto = px(7031591)
