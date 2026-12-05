"use client";

import Image from "next/image";
import { useRef } from "react";

function Profile({ profile }) {
  const dialog = useRef(null);
  const titleId = `perfil-${profile.id}`;

  return (
    <li>
      <button type="button" className="team-profile" aria-haspopup="dialog" onClick={() => dialog.current.showModal()}>
        <Image src={profile.photo} alt="" width={80} height={80} />
        <span>
          <strong>{profile.name}</strong>
          <span>{profile.role}</span>
          <span className="team-profile-link">Ver trayectoria</span>
        </span>
      </button>
      <dialog ref={dialog} className="team-dialog" aria-labelledby={titleId}>
        <form method="dialog"><button className="team-close" autoFocus>Cerrar</button></form>
        <p className="eyebrow">Perfil ficticio de demostración</p>
        <h3 id={titleId}>{profile.name}</h3>
        <p>{profile.role} · {profile.experience}</p>
        <ul>{profile.cv.map(item => <li key={item}>{item}</li>)}</ul>
      </dialog>
    </li>
  );
}

export default function TeamProfiles({ team }) {
  return (
    <div className="team">
      <p className="eyebrow">Perfiles ficticios de demostración</p>
      <h3>{team.heading}</h3>
      <ul className="team-list">{team.profiles.map(profile => <Profile key={profile.id} profile={profile} />)}</ul>
    </div>
  );
}
