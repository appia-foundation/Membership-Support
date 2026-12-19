import React from 'react';
import Admonition from '@theme/Admonition';
import Content from '@theme-original/DocItem/Content';

// This guide is a draft. The banner is injected above every page, rather than
// written into each file, so it can be removed in one place once the guide is approved.
export default function ContentWrapper(props) {
  return (
    <>
      <Admonition type="caution" title="Draft guidance. Items marked TO CONFIRM are not yet agreed." />
      <Content {...props} />
    </>
  );
}
