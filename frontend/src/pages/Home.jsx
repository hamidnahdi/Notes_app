

const Home = () => {
  return (
    <>
      <section className="public">
            <header className="flex justify-center text-3xl mb-1 text-blue-600">
                <h1>Welcome to <span className="nowrap">Shops name!</span></h1>
            </header>
            <hr className="border-blue-500 border-[2px] mx-1 mb-1"/>
            <main className="text-blue-600 my-1">
                <p>Located in Shop location, shops job .</p>
                <address className="public__addr">
                    address part 1,<br />
                    address part 2,<br />
                    address part 3,<br />
                    <a href="tel:+15555555555">Phone number</a>
                </address>
                <br />
                <p>Owner: Owner name</p>
            </main>

        </section>
    </>
  );
};

export default Home;