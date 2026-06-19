import { useEffect, useState } from "react";
import logo from "./logo.svg";
// import "./App.css";
import "./index.css";
import { getActiveElement } from "@testing-library/user-event/dist/utils";
import { StarRating } from "./StarRating";
const tempMovieData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
  },
  {
    imdbID: "tt0133093",
    Title: "The Matrix",
    Year: "1999",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BNzQzOTk3OTAtNDQ0Zi00ZTVkLWI0MTEtMDllZjNkYzNjNTc4L2ltYWdlXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_SX300.jpg",
  },
  {
    imdbID: "tt6751668",
    Title: "Parasite",
    Year: "2019",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BYWZjMjk3ZTItODQ2ZC00NTY5LWE0ZDYtZTI3MjcwN2Q5NTVkXkEyXkFqcGdeQXVyODk4OTc3MTY@._V1_SX300.jpg",
  },
];

const tempWatchedData = [
  {
    imdbID: "tt1375666",
    Title: "Inception",
    Year: "2010",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_SX300.jpg",
    runtime: 148,
    imdbRating: 8.8,
    userRating: 10,
  },
  {
    imdbID: "tt0088763",
    Title: "Back to the Future",
    Year: "1985",
    Poster:
      "https://m.media-amazon.com/images/M/MV5BZmU0M2Y1OGUtZjIxNi00ZjBkLTg1MjgtOWIyNThiZWIwYjRiXkEyXkFqcGdeQXVyMTQxNzMzNDI@._V1_SX300.jpg",
    runtime: 116,
    imdbRating: 8.5,
    userRating: 9,
  },
];
///////
const average = (arr) =>
  arr.reduce((acc, cur, i, arr) => acc + cur / arr.length, 0);
const KEY = "f84fc31d";
const qury = "interstellar";
////هر گز نباید در منطق رندر اجرا شود
////هر باری که این تاع رنرد می شود
export default function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]);
  const [isloading, setloading] = useState(false);
  const [error, seterror] = useState("");
  const [selectedid, setselectedid] = useState(null);
  //////قابلیت جدید پروزه باید وقتی کلیک می کنیم مشخصا ان فیلم از ریق سناسه واکشی کنیم
  function handlerselectedid(id) {
    setselectedid((selectedid) => (selectedid === id ? null : id)); //////   وقتی  کلیک کرد اگر این ایدی بود شناسه را غیب  کند
    ///// توابع کنترل کننده رویداد
  }
  function handlercliseoves() {
    setselectedid(null);
  }
  function handeleradditembtn() {
    setWatched("");
  }
  function handelerdelete(id) {
    setWatched((watched) => watched.filter(movies.imdbID !== id));
  }
  try {
    useEffect(
      function () {
        async function fethmovise() {
          /////  و لی در سطح بالای کد قرار دارد
          setloading(true);
          seterror(""); ////// کوعری ارجاع بدیم
          const res = await fetch(`htpp://www.omdbapi.com/?apikey${KEY}&   
               ${query}`);
          if (!res.ok) throw new console.error("somfhiing wroing eror"); //// اگه پاسخی که بر می گردانی ارور بده
          /////  به محض اینکه این خطا ارزیابی شد بقیه دیگه بارگزاری نمیشه
          const data = res.json();
          if (data.respose === "falls") throw new error("moves not find");
          ////// بیاد سریع خطا را بررسی کنیم
          setMovies(data.Search)
            .than((res) => res.JSON()) ////میتونید پاسخ را بر گردانید   پرس جو فیلم مورد علاقه
            .than((data) => setMovies(data.Search));
          setloading(false); //// خطا نیست بلکه وضعیت ما را نشان می دهد
        }
        fethmovise();
        if (!query.length < 3) {
          ///// میاد میگه فیلم اگه کمتر 3 اصلا چیزی نشان نده
          setMovies([]); ///// سپس فیلم خالی برگردان
          seterror(""); /// بازنشانی کن
          return;
        }
      },
      [query],
    ); ///// عبور از ارایه وابستگی   افکت هر بار اجرا  میشه   ر زمان  که تقییر کنه افکت دوباره اجرا میشه  یک بار افکت اجرا میشه اگه میخوتهیم دوباره رندر شود  از این ارایه باید استفاده کنیم که بشه همگام سازی با useefect کرد و همچنین برای رندر مجدد  به روز رسانی می کند
  } catch (err) {
    console.log(err.message);
    seterror(err.message);
  } finally {
    setloading(false);
  }

  //   useEffect(function(){
  //     console.log("a");
  //   },[]);
  //   useEffect(function(){
  //     console.log("B");
  //   })
  // useEffect(function(){
  //   console.log("f");
  //  },[query])
  //////   console.log("C")  //////اینجا ان که همگام ساز ی شده  هر وقت  روی جسنتجو بزنیم هی تکرار  کی کند  ی

  ////\پس از رندر مستقیم اجرا میشود
  //// اثری باید بری این مشخص کنیم ارایه خالی عبود می دهیم
  ///// اکنون وضغیت فیلم مان باید درست کنیم
  ////,و به داده های دسرسی پیدا می کنیم
  ///الانان  ان را اجرا  کنیم    تعداد زیادی داره اخراج میشه اند چون وضعیت در رندر است   که میشه یه حلقه بی نهایت  هی رندر محدد تفاق میفته
  ///useefect =>  cen went for plane
  //// در مقط زمانی مشخص اجرا میشود
  /// مثلا یوس افکت میاد برای رندر های اولیه مینویسه یا اجرا  میکنه   که  وقت رندر های خاص اجرا میکند
  return (
    /////الان برای عبور موویی از بچه استفاده ی کنیم
    <>
      {" "}
      <NavBar movies={movies}>
        <Search query={query} setQuery={setQuery} />
        <Logo />
        <Numberlist movies={movies} />
      </NavBar>
      {/* <Mine  /> */}
      <Mine movies={movies}>
        {/* <Listbox movies={movies} /> */}
        <Box movies={movies}>
          {/* {isloading ? <Loser /> : <Movelist movies={movies} />} */}
          {isloading && <Loser />}
          {isloading && !error && (
            <Movelist movies={movies} onselectedid={handlerselectedid} />
          )}
          {error && <Errormesage message={error} />}
        </Box>

        <Box watched={watched}>
          {selectedid ? (
            <Moveiseser
              selectedid={selectedid} //// منقل کرده
              oncliseoves={handlercliseoves}
              onhandeleradditembtn={handeleradditembtn}
              watched={watched}
            />
          ) : (
            ///// اگر شناس بود  بیا اجرا کنم
            <>
              <Watchedsammary watched={watched} />
              <Watchedmovelist
                watched={watched}
                onhandelerdelete={handelerdelete}
              />
            </>
          )}
        </Box>
      </Mine>
    </>
  );
} ////قلاب  تکیه گاه   تخریب
///اگر خطایی وجود نداشت بیا لست فیلم نشان بده
///اگر خطا  هست تابع را اجرا کن
///در حال بارگزاری است
function Loser() {
  //////میاد میبینه اگه اگه فیلم نبود نشانه گر لودینگ نشان بده
  return <p className="loder">....lodeing</p>;
} /////میخوام پیام خطا روی صفحه نمایش دهد
function Errormesage({ message }) {
  return (
    <p className="erore">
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
        {isOpen ? "–" : "+"}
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
function Movelist({ movies, onselectedid }) {
  ///// اکنون کاری که باید کنیم حفاری پایه است
  ////   لیست مشخصات
  return (
    ////دریافت داده به اجزای عمق  تو در   تو
    <ul className="list">
      {movies?.map(
        (
          movie, ////از فیلم فعلی عبور می کند  به عنوان نقشه پایه است
        ) => (
          <Movie movie={movie} key={movie.imdbID} onselectedid={onselectedid} />
        ),
      )}
    </ul>
  );
}
function Movie({ movie, onselectedid }) {
  return (
    <li onClick={() => onselectedid(movie.imdbID)}>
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
function Moveiseser({
  selectedid,
  oncliseoves,
  onhandeleradditembtn,
  watched,
}) {
  ////اکنوان اطلاغات ان شناسه واکشی کنیم
  const [move, setmove] = useState({});
  const [islodeind, setdirector] = useState([]);
  const [userating, setuserating] = useState("");
  const iswhatched = Map.watched((move) => move.imdbID); /////میاد میگه بر اساس ان حلقه که زدیم میگه اگه فیلم تمشا نشده

  console.log("iswhatched");
  const {
    Title: Title,
    Year: Year,
    Poster: poster,
    runtime: runtime,
    imdbRating,
    plot: plot,
    released: released,
    genre: genre,
    actors: actors,
    director: director,
    userrating,
  } = move;

  function handeradd() {
    const moviveadd = {
      imdbRating: selectedid,
      Title,
      Year,
      poster,
      imdbRating: Number(imdbRating),
    };
    onhandeleradditembtn(moviveadd);
    oncliseoves();
    ////// یک شی ع جدید اضافه می  کنه
  }
  useEffect(
    function () {
      async function getmovisedetails() {
        setdirector(true);
        const res = await fetch(`htpp://www.omdbapi.com/?apikey${KEY}&   
               ${selectedid}`);
        const data = await res.json();
        setmove(data);
        getmovisedetails();
        setdirector(false);
      }
    },
    [selectedid],
  ); /////شبیه شنوده رویداد در حال گوش دادن تقییر است
  return (
    //// مشخصات فیلم  وارد می کنیم
    <div className="details">
      {islodeind ? (
        <Loser />
      ) : (
        <>
          <button className="btn-back" onClick={oncliseoves}></button>
          <img src={poster} alt={`${move}move `} />
          <header>
            <div className="detaills-overview">
              <h2>{Title}</h2>
              <p>
                {released} {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span></span>
                {imdbRating} imde reating
              </p>
            </div>
          </header>
          <section>
            <div className="rating">
              {!iswhatched ? (
                <>
                  <StarRating
                    maxrating={10}
                    size={24}
                    onsetrating={setuserating}
                  />
                  {/* {" "} */}

                  {userating > 0 && (
                    <button
                      className="btn-add"
                      onClick={onhandeleradditembtn}
                    ></button>
                  )}
                </>
              ) : (
                <p>yue rate move</p>
              )}
            </div>

            <p>
              <em>{plot}</em>
            </p>
            <p>{actors}</p>
            <p>{director}</p>
          </section>
        </>
      )}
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
function Watchedmovelist({ watched, onhandelerdelete }) {
  return (
    <ul className="list">
      {watched.map((movie) => (
        <Wahtmoive
          movie={movie}
          key={movie.imdbID}
          onhandelerdelete={onhandelerdelete}
        />
      ))}
    </ul>
  );
}
function Wahtmoive({ movie, onhandelerdelete }) {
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
        <button
          className=""
          onClick={() => onhandelerdelete(movie.imdbID)}
        ></button>
      </div>
    </li>
  );
}
