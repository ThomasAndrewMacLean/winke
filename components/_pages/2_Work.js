import React, { useContext, useMemo, useState, useEffect } from 'react';
import { Section } from '../../styles';
import { Caroussel, PageTitle } from '../index';
import { PictureContext, BomenContext } from '../../utils/contexts';
import styled from 'styled-components';
import marked from 'marked';
import { createPortfolio, getImagePath } from '../../utils/portfolio';

const WorkSection = () => {
  const bomenRaw = useContext(BomenContext);
  const picsRaw = useContext(PictureContext);
  const portfolio = useMemo(() => createPortfolio(picsRaw, bomenRaw), [
    picsRaw,
    bomenRaw,
  ]);
  const pics = [
    ...portfolio.workItems,
    ...portfolio.landArtItems,
    ...portfolio.commissionedItems,
    portfolio.drawingsGallery,
    portfolio.studies,
  ];
  const [picSelected, setPicSelected] = useState(pics[0] && pics[0].id);
  const [subSelected, setSubSelected] = useState(0);
  const [fullScreen, setFullScreen] = useState(false);
  const [loading, setLoading] = useState(false);
  const selectedProject = pics.find((project) => project.id === picSelected);

  const keyPress = (e) => {
    if (!selectedProject) return;
    if (
      e.key === 'ArrowRight' &&
      subSelected !== selectedProject.pic.length - 1
    ) {
      setLoading(true);
      setSubSelected(subSelected + 1);
    } else if (e.key === 'ArrowLeft' && subSelected !== 0) {
      setLoading(true);

      setSubSelected(subSelected - 1);
    }
  };
  useEffect(() => {
    document.addEventListener('keydown', keyPress);
    return () => {
      document.removeEventListener('keydown', keyPress);
    };
  }, [subSelected, selectedProject]);

  const zoom = () => {
    setFullScreen(true);
  };
  const selectProject = (project) => {
    setPicSelected(project.id);
    setSubSelected(0);
    setLoading(true);
  };

  if (!selectedProject) return null;

  return (
    <Section>
      {fullScreen && (
        <Modal onClick={() => setFullScreen(false)}>
          <div style={{ position: 'relative' }}>
            {subSelected !== 0 && (
              <PreviousButton
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setLoading(true);
                  setSubSelected(subSelected - 1);
                }}
              >
                ←
              </PreviousButton>
            )}
            {subSelected !== selectedProject.pic.length - 1 && (
              <NextButton
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setLoading(true);
                  setSubSelected(subSelected + 1);
                }}
              >
                →
              </NextButton>
            )}
            <Pic
              src={getImagePath(selectedProject, subSelected, 'thumbs/small')}
              alt={selectedProject.name}
              imageIsLoading={loading}
              onLoad={() => setLoading(false)}
            ></Pic>
          </div>
        </Modal>
      )}
      <PageTitle titleName="workTitle"></PageTitle>

      <MobileSelector>
        <select
          id="mobile-project"
          aria-label="Choose a gallery"
          value={picSelected}
          onChange={(event) =>
            selectProject(
              pics.find((project) => String(project.id) === event.target.value)
            )
          }
        >
          <optgroup label="Werk">
            {portfolio.workItems
              .concat(portfolio.landArtItems)
              .map((project) => (
                <option value={project.id} key={project.id}>
                  {project.name}
                </option>
              ))}
          </optgroup>
          <optgroup label="In opdracht">
            {portfolio.commissionedItems.map((project) => (
              <option value={project.id} key={project.id}>
                {project.name}
              </option>
            ))}
          </optgroup>
          <optgroup label="Drawings / Studies">
            <option value={portfolio.drawingsGallery.id}>Drawings</option>
            <option value={portfolio.studies.id}>Studies</option>
          </optgroup>
        </select>
      </MobileSelector>
      <Caroussel key={selectedProject.id} projects={[selectedProject]} />
      <Big>
        <Uitleg>
          <h4>{selectedProject.name}</h4>
          <div
            dangerouslySetInnerHTML={{
              __html: marked(selectedProject.description || ''),
            }}
          ></div>
        </Uitleg>
        {selectedProject.pic.length > 1 && (
          <Subs>
            {subSelected !== 0 && (
              <PreviousButton
                style={{ color: 'black' }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSubSelected(subSelected - 1);
                }}
              >
                ←
              </PreviousButton>
            )}

            {subSelected !== selectedProject.pic.length - 1 && (
              <NextButton
                style={{ color: 'black' }}
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setSubSelected(subSelected + 1);
                }}
              >
                →
              </NextButton>
            )}
          </Subs>
        )}
        <Pic
          onClick={zoom}
          src={getImagePath(selectedProject, subSelected)}
          alt={selectedProject.name}
          onLoad={() => setLoading(false)}
          imageIsLoading={loading}
          loading="lazy"
        ></Pic>
        <Lijst>
          <ul>
            {portfolio.workItems.map((project) => (
              <Li
                active={picSelected === project.id}
                onClick={() => selectProject(project)}
                key={project.id}
              >
                {project.name}
              </Li>
            ))}
            {portfolio.landArtItems.map((project, index) => (
              <Li
                active={picSelected === project.id}
                onClick={() => selectProject(project)}
                key={project.id}
                separated={index === 0}
              >
                {project.name}
              </Li>
            ))}
          </ul>

          <ul>
            {portfolio.commissionedItems.map((project, index) => (
              <Li
                active={picSelected === project.id}
                onClick={() => selectProject(project)}
                key={project.id}
                separated={index === 0}
              >
                {project.name}
              </Li>
            ))}
            {/* <Li disabled separated>
              Merho
            </Li> */}
          </ul>

          <ul>
            <Li
              active={picSelected === portfolio.drawingsGallery.id}
              onClick={() => selectProject(portfolio.drawingsGallery)}
              separated
            >
              Drawings
            </Li>
            <Li
              active={picSelected === portfolio.studies.id}
              onClick={() => selectProject(portfolio.studies)}
            >
              Studies
            </Li>
          </ul>
        </Lijst>
      </Big>
    </Section>
  );
};
const MobileSelector = styled.div`
  display: none;
  @media (max-width: ${(props) => props.theme.medium}) {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    margin: 2rem 0 1rem;
    select {
      width: 100%;
      padding: 0.65rem;
      font: inherit;
    }
  }
`;
const PreviousButton = styled.button`
  z-index: 9;
  color: white;
  position: absolute;
  background: none;
  left: -35px;
  top: 0;
  height: 100%;
  width: 50px;
  cursor: pointer;
  outline: none;
  border: none;
`;

const NextButton = styled.button`
  z-index: 9;
  color: white;
  position: absolute;
  background: none;
  right: -35px;
  top: 0;
  height: 100%;
  outline: none;
  width: 50px;
  cursor: pointer;

  border: none;
`;
// const SelectorWrap = styled.div`
//   position: absolute;
//   bottom: 2vh;
//   display: flex;
// `;
// const Selector = styled.span`
//   width: 15px;
//   height: 15px;
//   background: ${(props) => (props.active ? '#666' : '#888')};
//   border: ${(props) => props.active && '2px solid #333'};

//   border-radius: 10px;
//   display: block;
//   cursor: ${(props) => !props.active && 'pointer'};
//   margin: 0 1rem;
// `;
const Li = styled.li`
  font-weight: ${(props) => props.active && 'bold'};
  color: ${(props) => props.active && 'black'};
  margin-top: ${(props) => props.separated && '1.75rem'};
  cursor: ${(props) => !props.disabled && 'pointer'};
  opacity: ${(props) => props.disabled && 0.6};
`;
// const Sub = styled.p`
//   color: ${(props) => props.active && 'black'};
//   font-weight: ${(props) => props.active && 'bold'};
//   /* font-weight: ${(props) => props.active && 'bold'}; */
// `;
const Subs = styled.div`
  position: absolute;

  display: flex;
  top: -35px;
  // left: 41%;
  width: 30%;
  object-fit: cover;
  margin: 0 4rem;
  margin-left: calc(35% + 4rem);

  ${NextButton} {
    right: 0;
    height: 40px;
    display: flex;
    justify-content: flex-end;
    align-items: center;
  }
  ${PreviousButton} {
    left: 0;
    height: 40px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
  }
  p {
    cursor: pointer;
    padding: 0 0.4rem;
  }
  svg {
    margin-top: 3px;
    margin-left: 5px;
    cursor: pointer;
    &:hover {
      color: var(--black);
    }
  }
`;
const Uitleg = styled.div`
  display: flex;
  flex-direction: column;
  /* justify-content: center; */
  /* padding: 2rem; */
  /* padding-left: 0; */

  width: 35%;
  top: 70px;
  position: absolute;

  p {
    /* font-size: 10px; */
    opacity: 0.6;
  }
  h4 {
    margin-bottom: 1rem;
    color: var(--black);
  }
`;
const Pic = styled.img`
  //outline: 1px solid #333;
  height: 50vh;
  object-position: center top;
  width: 30%;
  object-fit: contain;
  margin: 0 4rem;
  margin-left: calc(35% + 4rem);
  cursor: pointer;
  filter: ${(props) => props.imageIsLoading && 'blur(2px)'};
  overflow: hidden;
`;
const Lijst = styled.div`
  /*  THIS IS TO HAVE IT NICELY NEXT TO THE PICTURE */
  /* display: flex;
  flex-direction: column;
  padding: 2rem;
  justify-content: center;
  align-items: center; */

  position: absolute;
  right: 10px;
  /* top: 70px; */
  ul {
    list-style: none;
  }
  li {
    cursor: pointer;
  }
`;
const Big = styled.div`
  margin-top: 6rem;
  width: calc(50vw + 300px - 4rem);
  display: flex;
  position: relative;
  @media (max-width: ${(props) => props.theme.medium}) {
    display: none;
  }
`;
const Modal = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, 0.6);
  z-index: 99;
  img {
    height: 90vh;
    width: auto;
    margin: auto;
  }
`;
export default WorkSection;
