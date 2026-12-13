const localImage = (sourceId) => ({
  filename: sourceId,
  sourceId,
  sourceIndex: 0,
});

const sourcePhotos = (project, indexes) =>
  indexes
    .filter((index) => project && project.pic && project.pic[index])
    .map((index) => ({
      ...project.pic[index],
      sourceId: String(project.id),
      sourceIndex: index,
    }));

const allSourcePhotos = (project) =>
  sourcePhotos(
    project,
    (project.pic || []).map((_, index) => index)
  );

const findProject = (projects, id) =>
  projects.find((project) => project.id === id);

export const getImagePath = (project, imageIndex, size = 'thumbs') => {
  const photo = project.pic[imageIndex];
  const sourceId = photo.sourceId || project.id;
  const sourceIndex =
    photo.sourceIndex === undefined ? imageIndex : photo.sourceIndex;
  const directory = size ? `${size}/` : '';
  return `/images/${directory}${sourceId}-${sourceIndex}`;
};

export const createPortfolio = (rawPics, rawProjects) => {
  const records = rawPics
    .filter((project) => project.name && !project.home)
    .sort((a, b) => a.id - b.id);
  const projects = rawProjects || [];
  const byPicId = (id) => findProject(records, id);
  const byProjectId = (id) => findProject(projects, id);

  const silence = byPicId(9);
  const middleRevelation = byPicId(11);
  const revelationStudies = byPicId(17);
  const drawings = byPicId(14);
  const reflection = byPicId(15);
  const woudloopster = byPicId(16);
  const termiteMountain = byProjectId('termite mountain');
  const woudloper = byProjectId('bushranger');
  const mouflon = byProjectId('mouflon');

  const revelation = {
    ...middleRevelation,
    pic: [
      ...sourcePhotos(middleRevelation, [0, 1, 2, 3]),
      ...allSourcePhotos(revelationStudies),
      ...sourcePhotos(middleRevelation, [4]),
    ],
  };

  const studies = {
    id: 'studies-gallery',
    name: 'Studies',
    description: '',
    category: 'studies',
    pic: [
      ...sourcePhotos(reflection, [0, 1]),
      ...sourcePhotos(silence, [6, 7]),
      ...sourcePhotos(woudloper, [16, 17, 21]),
      ...allSourcePhotos(woudloopster),
    ],
  };

  const drawingsGallery = {
    ...drawings,
    name: 'Drawings',
    category: 'drawings',
    pic: [
      ...sourcePhotos(
        drawings,
        (drawings.pic || [])
          .map((_, index) => index)
          .filter((index) => ![24, 25, 26].includes(index))
      ),
      ...sourcePhotos(
        termiteMountain,
        (termiteMountain.pic || [])
          .map((_, index) => index)
          .filter((index) => index !== 1)
      ),
      ...sourcePhotos(woudloper, [18, 19, 20]),
      ...sourcePhotos(mouflon, [3, 4, 5, 6, 7]),
    ],
  };

  const silenceWork = {
    ...silence,
    pic: sourcePhotos(silence, [0, 1, 2, 3, 4, 5]),
  };
  const despair = records.find((project) => project.name.trim() === 'Despair');
  const updatedDespair = {
    ...despair,
    pic: [
      ...Array.from({ length: 7 }, (_, index) =>
        localImage(`despair-new-${index + 1}`)
      ),
      ...allSourcePhotos(despair),
    ],
  };

  const commissionedItems = records
    .filter(
      (project) =>
        project.category === 'in opdracht' &&
        project.id !== 12 &&
        project.id !== 13
    )
    .map((project) => ({
      ...project,
      pic: allSourcePhotos(project),
    }));
  const gerardGaudaen = records.find((project) =>
    project.name.trim().startsWith('Gerard Gaudaen')
  );
  commissionedItems.unshift({
    ...gerardGaudaen,
    name: 'Gerard Gaudaen',
    pic: Array.from({ length: 4 }, (_, index) =>
      localImage(`gerard-gaudaen-new-${index + 1}`)
    ),
  });
  commissionedItems.push({
    id: 'louis-neefs',
    name: 'Louis Neefs',
    description: '',
    category: 'in opdracht',
    pic: Array.from({ length: 5 }, (_, index) =>
      localImage(`louis-neefs-${index + 1}`)
    ),
  });

  const landArtItems = [
    {
      ...woudloper,
      name: 'Woudloper',
      description: woudloper.description || '',
      category: 'bomen',
      pic: sourcePhotos(woudloper, [
        7,
        8,
        9,
        10,
        11,
        12,
        13,
        14,
        15,
        0,
        1,
        2,
        3,
        4,
        5,
        6,
      ]),
    },
    {
      ...mouflon,
      name: 'Mouflon',
      description: mouflon.description || '',
      category: 'bomen',
      pic: [
        ...sourcePhotos(mouflon, [0, 1, 2]),
        ...sourcePhotos(mouflon, [8, 9, 10, 11, 12, 13, 14, 15]),
      ],
    },
  ];

  const orderedWorkItems = records
    .filter(
      (project) =>
        project.category === 'work' &&
        project.id !== 11 &&
        project.id !== 15 &&
        project.id !== 9
    )
    .map((project) =>
      project.id === 7
        ? updatedDespair
        : {
            ...project,
            pic: allSourcePhotos(project),
          }
    );
  orderedWorkItems.push(silenceWork, revelation);

  return {
    workItems: orderedWorkItems,
    landArtItems,
    commissionedItems,
    drawingsGallery,
    studies,
  };
};
