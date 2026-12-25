import React from 'react';

import { useTranslation } from 'ts/components/Translation';

import StateCardBlock from './components/Block';
import style from './index.module.scss';

interface StateCardProps {
  title?: string;
  description?: string[];
  status?: string;
  value?: (number | string | null)[];
  className?: string;
}

function StateCard({
  title,
  description,
  value,
  status,
  className,
}: StateCardProps): React.ReactElement | null {
  const { t } = useTranslation();

  if (!value?.length) return null;

  return (
    <figure className={`${style.components_state_card} ${className || ''}`}>
      <div className={style.components_state_card_header}>
        {t(title)}
      </div>
      <div className={style.components_state_card_body}>
        <StateCardBlock
          value={value?.[0]}
          title={description?.[0]}
        />
        <StateCardBlock
          value={value?.[1]}
          title={description?.[1]}
        />
        <StateCardBlock
          value={value?.[2]}
          title={description?.[2]}
        />
      </div>
      <div className={style.components_state_card_footer}>
        {t(status)}
      </div>
    </figure>
  );
}

export default StateCard;
