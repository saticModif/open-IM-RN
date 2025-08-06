import { FC, useState } from "react";
import { Image, ImageLoadEventData, NativeSyntheticEvent, TouchableOpacity, View } from "react-native";
import FastImage from "react-native-fast-image";
import { MessageType } from "@/constants";
import ImageView from "react-native-image-viewing";
import { isGifImage } from "@/utils/common";

import { IMessageItemProps } from ".";

const ImageMessageRender: FC<IMessageItemProps> = ({ message }) => {
  console.log(message);
  const isVideo = message.contentType === MessageType.VideoMessage;
  const imageUrl = isVideo ? message.videoElem?.snapshotPath : message.pictureElem?.sourcePicture.url;

  const [imageSize, setImageSize] = useState({ width: 240, height: 240 });
  const [visible, setIsVisible] = useState(false);

  // 检查是否为GIF图片
  const isGif = isGifImage(imageUrl);

  const handleImageLoad = (event: NativeSyntheticEvent<ImageLoadEventData>) => {
    const { width, height } = event.nativeEvent.source;
    const maxWidth = 240;
    const aspectRatio = width / height;

    let newWidth = maxWidth;
    let newHeight = maxWidth / aspectRatio;

    if (newHeight > height) {
      newHeight = height;
      newWidth = height * aspectRatio;
    }

    setImageSize({ width: newWidth, height: newHeight });
  };

  const ImageComponent = isGif ? FastImage : Image;
  const imageProps = isGif 
    ? {
        source: { uri: imageUrl },
        style: imageSize,
        resizeMode: FastImage.resizeMode.contain,
      }
    : {
        onLoad: handleImageLoad,
        source: { uri: imageUrl },
        style: imageSize,
        resizeMode: "contain" as const,
      };

  return (
    <View>
      <TouchableOpacity onPress={() => setIsVisible(true)}>
        <ImageComponent {...imageProps} />
      </TouchableOpacity>
      <ImageView images={[{ uri: imageUrl }]} imageIndex={0} visible={visible} onRequestClose={() => setIsVisible(false)} />
    </View>
  );
};

export default ImageMessageRender;
