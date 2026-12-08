import React, { useContext } from 'react';
import { PictureContext } from '../utils/contexts';
import PropTypes from 'prop-types';
import { getImageUrl, getImageName, getImageDescriptions } from '../utils';
import styled from 'styled-components';
import marked from 'marked';

const Image = ({
  imageId,
  imageIndex = 0,
  imageSourceId,
  imageSourceIndex = imageIndex,
  showName,
  children,
}) => {
  const pics = useContext(PictureContext);
  const imageUrl = imageSourceId
    ? `/images/thumbs/${imageSourceId}-${imageSourceIndex}`
    : getImageUrl(pics, imageId, false, imageIndex);
  return (
    <ImageWrap>
      <img src={imageUrl} alt={getImageName(pics, imageId)}></img>
      {children}
      {showName && (
        <ImageName>
          <h4>{getImageName(pics, imageId)}</h4>
          <div
            dangerouslySetInnerHTML={{
              __html: marked(getImageDescriptions(pics, imageId) || ''),
            }}
          ></div>
        </ImageName>
      )}
    </ImageWrap>
  );
};

export const ImageWrap = styled.div`
  position: relative;
  overflow: hidden;
`;
const ImageName = styled.div`
  h4 {
    margin-bottom: 1rem;
  }
  color: #333;
  display: flex;
  flex-direction: column;

  padding: 1.5rem 10vw;
  align-items: center;
  line-height: 1.5rem;
  text-align: center;
`;
Image.propTypes = {
  imageId: PropTypes.string.isRequired,
  imageIndex: PropTypes.number,
  imageSourceId: PropTypes.string,
  imageSourceIndex: PropTypes.number,
  showName: PropTypes.bool,
  children: PropTypes.node,
};

export default Image;
