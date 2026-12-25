import React from 'react';

import { useTranslation } from 'ts/components/Translation';
import { MARKER } from 'ts/helpers/copyPasteFormatter';

import type { IScoringProps } from './components/Scoring';
import Scoring from './components/Scoring';
import style from './index.module.scss';

interface ICardWithIconProps {
  title: string;
  description?: string;
  className?: string;
  value?: number | string | null;
  suffix?: string;
  icon?: string;
  size?: 's' | 'm' | 'l';
  scoring?: IScoringProps;
}

function CardWithIcon({
  title,
  description = '',
  className,
  value,
  suffix = '',
  icon,
  size = 'm',
  scoring,
}: ICardWithIconProps): React.ReactElement | null {
  const { t, text } = useTranslation();

  if (!value && value !== 0) return null;

  const figureClass = [style.card_with_icon];
  if (size === 'l') figureClass.push(style.card_with_icon_long);
  if (size === 's') figureClass.push(style.card_with_icon_small);
  if (className) figureClass.push(className);

  return (
    <figure className={figureClass.join(' ')}>
      {icon && (
        <img
          className={style.card_with_icon_icon}
          alt={text(title || '')}
          src={icon}
        />
      )}

      <p className={style.card_with_icon_value}>
        {MARKER}
        {value}
        {suffix || ''}
      </p>

      <h4 className={style.card_with_icon_title}>
        {t(title || '')}
      </h4>

      <figcaption className={style.card_with_icon_description}>
        {t(description || '')}
      </figcaption>

      {scoring ? (
        <Scoring
          title={scoring?.title}
          value={scoring?.value}
          total={scoring?.total}
        />
      ) : null}
    </figure>
  );
}

export default CardWithIcon;
