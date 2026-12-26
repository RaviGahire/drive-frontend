const MASONRY_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1796912813667-4a5125c44910?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1796930176805-c18d4ac4f3b9?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1796062975800-20ff369a4ffe?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[2/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1796068152678-4fd71f872091?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-square',
  },
  {
    src: 'https://plus.unsplash.com/premium_photo-1793700716025-c31f302ea77d?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://plus.unsplash.com/premium_photo-1793700716025-c31f302ea77d?q=80&w=737&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://plus.unsplash.com/premium_photo-1783869714490-8e61ca9dbeab?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[2/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1796479629609-1462cb84a6a7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1797573613666-f5c87b1ba736?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-square',
  },
  {
    src: 'https://images.unsplash.com/photo-1797323649325-4dd732ac6f8c?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://images.unsplash.com/photo-1797811123345-b797d37dbfa7?q=80&w=686&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[4/3]',
  },
  {
    src: 'https://images.unsplash.com/photo-1797362010275-8d87c601941d?q=80&w=676&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[2/3]',
  },
  {
    src: 'https://plus.unsplash.com/premium_photo-1795520214461-8a5b12ab36f7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-square',
  },
  {
    src: 'https://plus.unsplash.com/premium_photo-1795520214461-8a5b12ab36f7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[3/4]',
  },
  {
    src: 'https://plus.unsplash.com/premium_photo-1795520214461-8a5b12ab36f7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D',
    aspect: 'aspect-[4/3]',
  },
];

export function MasonryBackground() {
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
    >
      <div className="columns-2 sm:columns-3 lg:columns-5 gap-3 sm:gap-4 p-3 sm:p-4 -mt-8">
        {MASONRY_IMAGES.map((img, index) => (
          <div
            key={`${img.src} - ${index}`}
            className={`mb-3 sm:mb-4 break-inside-avoid rounded-lg overflow-hidden border border-outline bg-surface-container ${img.aspect}`}
          >
            <img src={img.src} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
      <div className="absolute inset-0 bg-background/70" />
    </div>
  );
}
