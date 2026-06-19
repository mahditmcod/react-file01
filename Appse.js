import { useEffect, useState } from 'react';
import logo from './logo.svg';
// import "./App.css";
import './index.css';
const tempMovieData = [
  {
    imdbID: 'tt1375666',
    Title: 'Inception',
    Year: '2010',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
  },
  {
    imdbID: 'tt0133093',
    Title: 'The Matrix',
    Year: '1999',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg',
  },
  {
    imdbID: 'tt6751668',
    Title: 'Parasite',
    Year: '2019',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg',
  },
];

const tempWatchedData = [
  {
    imdbID: 'tt1375666',
    Title: 'Inception',
    Year: '2010',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg',
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: 'tt0088763',
    Title: 'Back to the Future',
    Year: '1985',
    Poster:
      'https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg',
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];

const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);

export default function App() {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]);
  const [loading, setloading] = useState('');
  const [error, seterror] = useState(false);
  const [selectid, setselectid] = useState(null);
  try {
    useEffect(
      function () {
        async function apimovies() {
          seterror(true);
          const res = await fetch(`htpp://www.omdbapi.com/?apikey${KEY}&   
               ${query}`);
          if (!res.data) throw new 'the not find loading'();
          const data = res.json();
          if (!data.respose) throw new 'dosnt was find message   '();
          setMovies(data.Search);
          seterror(false);
        }
        if (query.length < 3) {
          setMovies([]);
          seterror('');
          return;
        }
      }[query],
    );
  } catch (error) {
    console.log(error.message);
  }
  function handeradd(moive) {
    setWatched((watched) => [...watched, moive]);
  }
  function handerclosse(id) {
    setselectid((whatch) => whatch.map(selectid.whach == id ? null : id));
  }
  function haderdekaert(id) {
    setselectid((move) => move.feter());
  }

  return (
    /////الان برای عبور موویی از بچه استفاده ی کنیم
    <>
      {' '}
      <NavBar movies={movies}>
        <Search query={query} setQuery={setQuery} />
        <Logo />
        <Numberlist movies={movies} />
      </NavBar>
      {/* <Mine  /> */}
      <Mine movies={movies}>
        {/* <Listbox movies={movies} /> */}
        <Box movies={movies}>
          {loading && <Loder />}
          {loading && !error && <Movelist movies={movies} />}
          {error && <Messsageaerror message={error} />}
          {/* <Movelist movies={movies} /> */}
        </Box>

        <Box watched={watched}>
          {selectid ? (
            <Movesert
              selectid={selectid}
              onhanderclosse={handerclosse}
              onhanderadd={handeradd}
            />
          ) : (
            <>
              <Watchedsammary watched={watched} />
              <Watchedmovelist watched={watched} />
            </>
          )}
        </Box>
      </Mine>
    </>
  );
}

function Loder() {
  return (
    <div className="loder">
      <p>....loding</p>
    </div>
  );
}
function Messsageaerror({ message }) {
  return (
    <p className="">
      <span></span> {message}
    </p>
  );
}
///// تغمیر حفاری برای اینکه جزع زیاد بشه کار سختی است
function NavBar({ children }) {
  /////باید ببنیم اجزا قابل اسنفاده مجدد استت اگه هست ارزش  تجزیه کردن دارد
  return <nav className="nav-bar">{children}</nav>; ///////الان ان  واسطه را حذف کردیم
} ////برای ایتکه این تودر تو این اجزا زیاد  گیج کننده نباشد میاد با بچه این حفره را پر می کنیم
function Logo() {
  return (
    <div className="logo">
      <span role="img">🍿</span>
      <h1>usePopcorn</h1>
    </div>
  );
}
function Search({ query, setQuery }) {
  return (
    <input
      className="search"
      type="text"
      placeholder="Search movies..."
      value={query}
      onChange={(e) => setQuery(e.target.value)}
    />
  );
}
////////
function Numberlist({ movies }) {
  return (
    <p className="num-results">
      Found <strong>{movies.length}</strong> results
    </p>
  );
} ///// جدا سازی منطقی  میتونیم هر سمت از هم جدا کنیم
function Mine({ children }) {
  return <main className="main">{children}</main>; //// اینجا به دوقسمت قسیم میشه
}
function Box({ children }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="box">
      <button className="btn-toggle" onClick={() => setIsOpen((open) => !open)}>
        {isOpen ? '–' : '+'}
      </button>
      {isOpen && children}
    </div>
  ); //////حفاری  پایه باید انجام دهیم برای تعدد فیلم ها
}
//// اینا چون شکل هم بودن از روش استفده محح استفده کردیم
/*function Watchedbox({ children }) {
  const [isOpen2, setIsOpen2] = useState(true);

  return (
    <div className="box">
      <button
        className="btn-toggle"
        onClick={() => setIsOpen2((open) => !open)}
      >
        {isOpen2 ? "–" : "+"}
      </button>
      {
        isOpen2 && children /////این لیست تماشا شده ها را از ازیه عبور دهیم
        // <></>
      }
    </div>
  );
}
  */
function Movelist({ movies }) {
  ///// اکنون کاری که باید کنیم حفاری پایه است
  ////   لیست مشخصات
  return (
    ////دریافت داده به اجزای عمق  تو در   تو
    <ul className="list">
      {movies?.map(
        (
          movie, ////از فیلم فعلی عبور می کند  به عنوان نقشه پایه است
        ) => (
          <Movie movie={movie} key={movie.imdbID} />
        ),
      )}
    </ul>
  );
}
function Movie({ movie }) {
  return (
    <li>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>🗓</span>
          <span>{movie.Year}</span>
        </p>
      </div>
    </li>
  );
}
function Movesert({ selectid, onhanderclosse, onhanderadd }) {
  try {
    useEffect(function () {
      async function movelist() {
        const res = await fetch(`htpp://www.omdbapi.com/?apikey${KEY}&   
               ${selectid}`);
        if (!res.data) throw new 'the not find loading'();
        const data = res.json();
      }
      movelist();
    });
  } catch (error) {
    console.log(error);
  }

  return (
    <div className="details">
      <button className="" onClick={() => onhanderadd()}>
        ....add to list{' '}
      </button>
    </div>
  );
}

function Watchedsammary({ watched }) {
  /////اگر همه چیز عبور شده یغنی این فیلم دید ه شده اسن ما این به والد پاس دادیم
  const avgImdbRating = average(watched.map((movie) => movie.imdbRating));
  const avgUserRating = average(watched.map((movie) => movie.userRating));
  const avgRuntime = average(watched.map((movie) => movie.runtime));
  return (
    <div className="summary">
      <h2>Movies you watched</h2>
      <div>
        <p>
          <span>#️⃣</span>
          <span>{watched.length} movies</span>
        </p>
        <p>
          <span>⭐️</span>
          <span>{avgImdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{avgUserRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{avgRuntime} min</span>
        </p>
      </div>
    </div>
  );
}
function Watchedmovelist({ watched }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <Wahtmoive movie={movie} key={movie.imdbID} />
      ))}
    </ul>
  );
}
function Wahtmoive({ movie }) {
  return (
    <li>
      <img src={movie.Poster} alt={`${movie.Title} poster`} />
      <h3>{movie.Title}</h3>
      <div>
        <p>
          <span>⭐️</span>
          <span>{movie.imdbRating}</span>
        </p>
        <p>
          <span>🌟</span>
          <span>{movie.userRating}</span>
        </p>
        <p>
          <span>⏳</span>
          <span>{movie.runtime} min</span>
        </p>
      </div>
    </li>
  );
}
