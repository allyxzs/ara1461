.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1461 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1461 demo
grafico:
	./bin/ara1461 grafico > assets/grafico.svg
serve:
	./bin/ara1461 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1461 grafico > /tmp/ara1461-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1461-grafico-check.svg
	./bin/ara1461 demo > /dev/null
	./bin/ara1461 analyze exemplo/bands.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
