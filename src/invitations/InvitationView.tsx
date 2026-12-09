import { BalloonParty } from './balloon-party/BalloonParty';
import { findLanguage } from './copy';
import { findDesign } from './designs';
import { hostsFirst } from './kankotri';
import { GodhBharai } from './godh-bharai/GodhBharai';
import { FloralGarden } from './floral-garden/FloralGarden';
import { RoyalPalace } from './royal-palace/RoyalPalace';
import { Speak } from './shared/lang';
import type { SendReply } from './shared/useReply';
import './shared/shared.css';
import { isBabyShower, isBirthday, isOccasionCard, type Invitation, type WeddingInvitation } from './types';

export type DesignProps<Data = WeddingInvitation> = {
  data: Data;
  /** Saves a guest's reply. Left out in samples and previews, where nothing is saved. */
  onReply?: SendReply;
  /** Parts a cheaper plan leaves out. */
  music?: boolean;
  replies?: boolean;
};

/** Shows an invitation in the design its owner chose, speaking its language. */
export const InvitationView = (props: DesignProps<Invitation>) => (
  <Speak language={findLanguage(props.data.language)}>
    <Design {...props} />
  </Speak>
);

const Design = (props: DesignProps<Invitation>) => {
  const { data } = props;
  if (isOccasionCard(data)) return null;
  if (isBirthday(data)) return <BalloonParty {...props} data={data} />;
  if (isBabyShower(data)) return <GodhBharai {...props} data={data} />;

  const { id } = findDesign(data.design);
  const Couple = id === 'floral-garden' ? FloralGarden : RoyalPalace;
  const story = data.story.map((chapter) => ({
    ...chapter,
    image: chapter.image?.replace(/^\/art\/[\w-]+\//, `/art/${id}/`),
  }));
  return <Couple {...props} data={hostsFirst({ ...data, story })} />;
};
